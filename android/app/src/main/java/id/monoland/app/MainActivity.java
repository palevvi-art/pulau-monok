package id.monoland.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.res.AssetManager;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.DisplayCutout;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * Satu layar WebView yang menjalankan game dari berkas di dalam aplikasi.
 * Aplikasi ini tidak punya izin internet, dan alamat selain berkas game selalu ditolak.
 */
public class MainActivity extends Activity {
    // alamat khusus dari Google untuk isi aplikasi; dianggap aman oleh WebView, jadi mikrofon boleh dipakai
    private static final String HOST = "appassets.androidplatform.net", AWAL = "https://" + HOST + "/index.html";
    private static final String CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
    private static final int MINTA_MIK = 1, PILIH_GAMBAR = 2;

    private FrameLayout wadah;
    private WebView web;
    private PermissionRequest tungguMik;
    private ValueCallback<Uri[]> tungguGambar;
    private File foto;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = Build.VERSION.SDK_INT >= 30 ? WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS : WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        wadah = new FrameLayout(this);
        wadah.setBackgroundColor(getColor(R.color.langit));
        setContentView(wadah);
        wadah.setOnApplyWindowInsetsListener((v, i) -> { jarak(i); return i; });
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::mundur);
        try {
            pasangWeb();
        } catch (RuntimeException e) { // WebView sedang diperbarui atau dimatikan
            new AlertDialog.Builder(this).setMessage(R.string.webview_lama).setPositiveButton(android.R.string.ok, (d, w) -> finish()).setCancelable(false).show();
        }
        penuh();
    }

    @SuppressLint("SetJavaScriptEnabled") // semua skrip berasal dari berkas aplikasi sendiri
    private void pasangWeb() {
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.langit));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true); // untuk membaca foto yang dipilih
        s.setGeolocationEnabled(false);
        // APK tes sengaja mengizinkan zoom, meniru Chrome yang disetel "paksa zoom", supaya pengamannya di dalam game bisa diuji
        boolean tes = (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        s.setSupportZoom(tes);
        s.setBuiltInZoomControls(tes);
        s.setDisplayZoomControls(false);
        s.setUseWideViewPort(true);
        s.setTextZoom(100); // ukuran huruf sistem yang besar tidak merusak papan soal
        s.setBlockNetworkLoads(true);
        WebView.setWebContentsDebuggingEnabled(tes);
        web.addJavascriptInterface(new Jembatan(), "MonokApp");
        web.setWebViewClient(new Klien());
        web.setWebChromeClient(new Layar());
        wadah.addView(web, new FrameLayout.LayoutParams(-1, -1));
        web.loadUrl(AWAL);
    }

    /* ---------- berkas game ---------- */
    private class Klien extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if ("data".equals(u.getScheme()) || "blob".equals(u.getScheme())) return null;
            String p = u.getPath() == null || u.getPath().equals("/") ? "index.html" : u.getPath().substring(1);
            if (!"https".equals(u.getScheme()) || !HOST.equals(u.getHost()) || p.contains("..")) return jawab(404, "Not Found", "text/plain", kosong());
            try {
                return jawab(200, "OK", jenis(p), getAssets().open(p, AssetManager.ACCESS_STREAMING));
            } catch (IOException e) {
                return jawab(404, "Not Found", "text/plain", kosong());
            }
        }

        // tidak ada link keluar di game ini; kalaupun ada, tidak dibuka
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !HOST.equals(r.getUrl().getHost()); }

        @Override public void onPageFinished(WebView v, String url) { wadah.requestApplyInsets(); }

        // HP kehabisan memori: muat ulang, bukan menutup aplikasi. Progres sudah tersimpan
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            wadah.removeView(v);
            v.destroy();
            web = null;
            if (!isFinishing()) recreate();
            return true;
        }
    }

    private static InputStream kosong() { return new ByteArrayInputStream(new byte[0]); }

    private static WebResourceResponse jawab(int kode, String ket, String jenis, InputStream isi) {
        Map<String, String> h = new HashMap<>();
        h.put("Content-Security-Policy", CSP);
        h.put("X-Content-Type-Options", "nosniff");
        h.put("Cache-Control", "no-store"); // sesudah aplikasi diperbarui, berkas lama tidak terpakai lagi
        boolean teks = jenis.startsWith("text/") || jenis.endsWith("json");
        return new WebResourceResponse(jenis, teks ? "utf-8" : null, kode, ket, h, isi);
    }

    private static String jenis(String p) {
        switch (p.substring(p.lastIndexOf('.') + 1)) {
            case "html": return "text/html";
            case "js": return "text/javascript";
            case "css": return "text/css";
            case "png": return "image/png";
            case "ico": return "image/x-icon";
            case "mp3": return "audio/mpeg";
            case "woff2": return "font/woff2";
            case "webmanifest": return "application/manifest+json";
            default: return "application/octet-stream";
        }
    }

    /* ---------- mikrofon dan foto ---------- */
    private class Layar extends WebChromeClient {
        @Override public void onPermissionRequest(PermissionRequest r) {
            boolean mik = HOST.equals(r.getOrigin().getHost()) && r.getResources().length == 1 && PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r.getResources()[0]);
            if (!mik) { r.deny(); return; }
            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) { r.grant(r.getResources()); return; }
            if (tungguMik != null) tungguMik.deny();
            tungguMik = r;
            requestPermissions(new String[] { Manifest.permission.RECORD_AUDIO }, MINTA_MIK);
        }

        @Override public void onPermissionRequestCanceled(PermissionRequest r) { if (r == tungguMik) tungguMik = null; }

        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (tungguGambar != null) tungguGambar.onReceiveValue(null);
            tungguGambar = cb;
            Intent pilih = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*");
            Intent buka = Intent.createChooser(pilih, getString(R.string.pilih_gambar));
            foto = new File(BerkasProvider.folder(MainActivity.this), "foto.jpg");
            foto.delete();
            Uri u = BerkasProvider.uri(foto);
            Intent kamera = new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, u).addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
            kamera.setClipData(ClipData.newRawUri("", u));
            if (kamera.resolveActivity(getPackageManager()) != null) buka.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[] { kamera });
            try {
                startActivityForResult(buka, PILIH_GAMBAR);
            } catch (RuntimeException e) {
                tungguGambar = null;
                return false;
            }
            return true;
        }
    }

    @Override public void onRequestPermissionsResult(int kode, String[] izin, int[] hasil) {
        super.onRequestPermissionsResult(kode, izin, hasil);
        if (kode != MINTA_MIK || tungguMik == null) return;
        PermissionRequest r = tungguMik;
        tungguMik = null;
        if (hasil.length > 0 && hasil[0] == PackageManager.PERMISSION_GRANTED) r.grant(r.getResources()); else r.deny();
    }

    @Override protected void onActivityResult(int kode, int hasil, Intent d) {
        super.onActivityResult(kode, hasil, d);
        if (kode != PILIH_GAMBAR || tungguGambar == null) return;
        Uri u = hasil == RESULT_OK && d != null ? d.getData() : null;
        if (u == null && hasil == RESULT_OK && foto != null && foto.length() > 0) u = BerkasProvider.uri(foto);
        tungguGambar.onReceiveValue(u == null ? null : new Uri[] { u });
        tungguGambar = null;
    }

    /* ---------- dipanggil dari game ---------- */
    private class Jembatan {
        @JavascriptInterface public void bagikan(String isi, String nama) {
            try {
                File f = new File(BerkasProvider.folder(MainActivity.this), "laporan-monoland.png");
                try (FileOutputStream o = new FileOutputStream(f)) { o.write(Base64.decode(isi, Base64.DEFAULT)); }
                Uri u = BerkasProvider.uri(f);
                Intent k = new Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                k.setClipData(ClipData.newRawUri("", u));
                runOnUiThread(() -> startActivity(Intent.createChooser(k, getString(R.string.bagikan))));
            } catch (IOException | RuntimeException e) {
                runOnUiThread(() -> { if (web != null) web.evaluateJavascript("UI.toast('Laporannya belum bisa dibagikan')", null); });
            }
        }
    }

    /* ---------- layar penuh, poni, dan papan ketik ---------- */
    private void jarak(WindowInsets i) {
        int atas = 0, bawah = 0;
        if (Build.VERSION.SDK_INT >= 30) {
            Insets c = i.getInsets(WindowInsets.Type.displayCutout());
            atas = c.top;
            bawah = i.isVisible(WindowInsets.Type.ime()) ? i.getInsets(WindowInsets.Type.ime()).bottom : 0;
        } else if (Build.VERSION.SDK_INT >= 28) {
            DisplayCutout c = i.getDisplayCutout();
            if (c != null) atas = c.getSafeInsetTop();
        }
        wadah.setPadding(0, 0, 0, bawah);
        if (web != null) web.evaluateJavascript("document.documentElement&&document.documentElement.style.setProperty('--atas','" + Math.round(atas / getResources().getDisplayMetrics().density) + "px')", null);
    }

    @SuppressWarnings("deprecation") private void penuh() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController();
            if (c == null) return;
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsets.Type.systemBars());
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override public void onWindowFocusChanged(boolean ada) { super.onWindowFocusChanged(ada); if (ada) penuh(); }

    /* ---------- tombol kembali dan daur hidup ---------- */
    private void mundur() {
        if (web == null) { finish(); return; }
        // halaman Privasi dan Kredit tidak punya fungsi kembali(), jadi mundur satu halaman
        web.evaluateJavascript("typeof kembali==='function'?kembali():'halaman'", v -> {
            if ("true".equals(v)) return;
            if ("\"halaman\"".equals(v)) { web.loadUrl(AWAL); return; }
            moveTaskToBack(true);
        });
    }

    // Android 12 ke bawah; Android 13 ke atas memakai OnBackInvokedCallback yang didaftarkan di onCreate
    @SuppressLint("GestureBackNavigation") @SuppressWarnings("deprecation") @Override public void onBackPressed() { mundur(); }

    @Override protected void onPause() { super.onPause(); if (web != null) web.onPause(); }
    @Override protected void onResume() { super.onResume(); if (web != null) web.onResume(); penuh(); }
    @Override protected void onDestroy() {
        if (web != null) { wadah.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }
}
