package ru.block4.horror;

import android.app.Activity;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity {
    private static final String APP_HOST = "appassets.local";
    private static final String OTA_BASE_URL = "https://raw.githubusercontent.com/Bebrazui/block4-horror/master/ota/";
    private static final int BUILTIN_OTA_VERSION = 1;

    private WebView webView;
    private TextView otaBanner;
    private File otaDir;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        otaDir = new File(getFilesDir(), "ota_www");

        Window window = getWindow();
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        window.getDecorView().setBackgroundColor(Color.parseColor("#070707"));

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = window.getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            window.setAttributes(lp);
        }

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#070707"));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#070707"));
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);
        webView.setHapticFeedbackEnabled(false);
        webView.setLongClickable(false);
        webView.setOnLongClickListener(v -> true);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (!APP_HOST.equals(url.getHost())) {
                    return emptyResponse(404, "Offline");
                }
                String path = url.getPath();
                if (path == null || path.isEmpty() || "/".equals(path)) {
                    path = "index.html";
                } else if (path.startsWith("/")) {
                    path = path.substring(1);
                }
                if (path.contains("..")) {
                    return emptyResponse(403, "Forbidden");
                }
                try {
                    InputStream is;
                    File otaFile = new File(otaDir, path);
                    if (otaFile.isFile()) {
                        is = new FileInputStream(otaFile);
                    } else {
                        is = getAssets().open("www/" + path);
                    }
                    Map<String, String> headers = new HashMap<>();
                    headers.put("Cache-Control", "no-store");
                    return new WebResourceResponse(getMimeType(path), "UTF-8", 200, "OK", headers, is);
                } catch (IOException e) {
                    return emptyResponse(404, "Not Found");
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !APP_HOST.equals(request.getUrl().getHost());
            }
        });

        root.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
        ));

        otaBanner = new TextView(this);
        otaBanner.setTextColor(Color.parseColor("#dcd8cf"));
        otaBanner.setBackgroundColor(Color.parseColor("#181816"));
        otaBanner.setTextSize(12f);
        otaBanner.setPadding(28, 12, 28, 12);
        otaBanner.setVisibility(View.GONE);
        FrameLayout.LayoutParams bp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT,
                FrameLayout.LayoutParams.WRAP_CONTENT,
                Gravity.TOP | Gravity.CENTER_HORIZONTAL
        );
        bp.topMargin = 24;
        root.addView(otaBanner, bp);

        setContentView(root);
        applyImmersive();
        webView.loadUrl("https://" + APP_HOST + "/index.html");

        checkOtaUpdateAsync();
    }

    private void showBanner(final String text, final long autoHideMs) {
        runOnUiThread(() -> {
            if (otaBanner == null) return;
            otaBanner.setText(text);
            otaBanner.setVisibility(View.VISIBLE);
            if (autoHideMs > 0) {
                otaBanner.removeCallbacks(hideBannerRunnable);
                otaBanner.postDelayed(hideBannerRunnable, autoHideMs);
            }
        });
    }

    private final Runnable hideBannerRunnable = () -> {
        if (otaBanner != null) otaBanner.setVisibility(View.GONE);
    };

    private void checkOtaUpdateAsync() {
        new Thread(() -> {
            try {
                SharedPreferences prefs = getSharedPreferences("block4_ota", MODE_PRIVATE);
                int currentVersion = Math.max(BUILTIN_OTA_VERSION, prefs.getInt("version", BUILTIN_OTA_VERSION));

                byte[] manifestBytes = httpGet(OTA_BASE_URL + "version.json?t=" + System.currentTimeMillis());
                if (manifestBytes == null) return;

                JSONObject manifest = new JSONObject(new String(manifestBytes, StandardCharsets.UTF_8));
                int remoteVersion = manifest.optInt("version", 0);
                JSONArray files = manifest.optJSONArray("files");
                if (remoteVersion <= currentVersion || files == null || files.length() == 0) {
                    return;
                }

                showBanner("Обновление...", 0);

                File tmpDir = new File(getFilesDir(), "ota_tmp");
                deleteRecursive(tmpDir);
                if (!tmpDir.mkdirs()) return;

                for (int i = 0; i < files.length(); i++) {
                    String rel = files.getString(i);
                    if (rel == null || rel.isEmpty() || rel.contains("..") || rel.startsWith("/")) {
                        deleteRecursive(tmpDir);
                        showBanner("Ошибка обновления", 2500);
                        return;
                    }
                    byte[] data = httpGet(OTA_BASE_URL + rel + "?v=" + remoteVersion);
                    if (data == null) {
                        deleteRecursive(tmpDir);
                        showBanner("Нет связи с сервером", 2500);
                        return;
                    }
                    File outFile = new File(tmpDir, rel);
                    File parent = outFile.getParentFile();
                    if (parent != null && !parent.exists()) parent.mkdirs();
                    try (FileOutputStream fos = new FileOutputStream(outFile)) {
                        fos.write(data);
                    }
                }

                File oldDir = new File(getFilesDir(), "ota_old");
                deleteRecursive(oldDir);
                if (otaDir.exists()) otaDir.renameTo(oldDir);
                if (!tmpDir.renameTo(otaDir)) {
                    if (oldDir.exists()) oldDir.renameTo(otaDir);
                    showBanner("Не удалось применить", 2500);
                    return;
                }
                deleteRecursive(oldDir);

                prefs.edit().putInt("version", remoteVersion).apply();

                runOnUiThread(() -> {
                    if (webView == null) return;
                    webView.evaluateJavascript("Boolean(window.__block4Playing)", result -> {
                        if ("true".equals(result)) {
                            showBanner("Обновлено — применится при перезапуске", 4000);
                        } else {
                            showBanner("Обновлено", 1600);
                            webView.loadUrl("https://" + APP_HOST + "/index.html");
                        }
                    });
                });
            } catch (Exception ignored) {
                // Офлайн или нет доступа к GitHub — спокойно продолжаем работу на локальных файлах
            }
        }).start();
    }

    private byte[] httpGet(String urlStr) {
        HttpURLConnection conn = null;
        try {
            URL url = new URL(urlStr);
            conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("GET");
            conn.setConnectTimeout(4500);
            conn.setReadTimeout(9000);
            conn.setUseCaches(false);
            if (conn.getResponseCode() != 200) return null;
            try (InputStream is = conn.getInputStream();
                 ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                byte[] buf = new byte[8192];
                int n;
                while ((n = is.read(buf)) != -1) bos.write(buf, 0, n);
                return bos.toByteArray();
            }
        } catch (IOException e) {
            return null;
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    private void deleteRecursive(File f) {
        if (f == null || !f.exists()) return;
        if (f.isDirectory()) {
            File[] children = f.listFiles();
            if (children != null) {
                for (File c : children) deleteRecursive(c);
            }
        }
        f.delete();
    }

    private WebResourceResponse emptyResponse(int code, String reason) {
        return new WebResourceResponse(
                "text/plain",
                "UTF-8",
                code,
                reason,
                new HashMap<>(),
                new ByteArrayInputStream(new byte[0])
        );
    }

    private String getMimeType(String path) {
        String p = path.toLowerCase();
        if (p.endsWith(".html") || p.endsWith(".htm")) return "text/html";
        if (p.endsWith(".js") || p.endsWith(".mjs")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
        if (p.endsWith(".webp")) return "image/webp";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".wasm")) return "application/wasm";
        if (p.endsWith(".ogg")) return "audio/ogg";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        return "application/octet-stream";
    }

    private void applyImmersive() {
        View decor = getWindow().getDecorView();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController ctrl = getWindow().getInsetsController();
            if (ctrl != null) {
                ctrl.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                ctrl.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            decor.setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
            );
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) applyImmersive();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript(
                    "window.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape'}));",
                    null
            );
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (webView != null) webView.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
        applyImmersive();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
