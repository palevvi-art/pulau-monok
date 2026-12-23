package id.pulaumonok.app;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

/** Meminjamkan satu berkas sementara (gambar laporan, foto kamera) ke aplikasi yang dipilih orang tua. */
public class BerkasProvider extends ContentProvider {
    static final String ALAMAT = "id.pulaumonok.app.berkas";

    static File folder(Context c) {
        File d = new File(c.getCacheDir(), "berbagi");
        d.mkdirs();
        return d;
    }

    static Uri uri(File f) {
        return new Uri.Builder().scheme("content").authority(ALAMAT).appendPath(f.getName()).build();
    }

    private File berkas(Uri u) throws FileNotFoundException {
        String n = u.getLastPathSegment();
        // hanya nama polos, supaya tidak bisa menunjuk ke luar folder ini
        if (n == null || !n.matches("[A-Za-z0-9_-]+\\.(png|jpg)")) throw new FileNotFoundException();
        return new File(folder(getContext()), n);
    }

    @Override public boolean onCreate() { return true; }

    @Override public String getType(Uri u) {
        return String.valueOf(u.getLastPathSegment()).endsWith(".jpg") ? "image/jpeg" : "image/png";
    }

    @Override public ParcelFileDescriptor openFile(Uri u, String mode) throws FileNotFoundException {
        return ParcelFileDescriptor.open(berkas(u), ParcelFileDescriptor.parseMode(mode));
    }

    @Override public Cursor query(Uri u, String[] kolom, String s, String[] a, String o) {
        String[] k = kolom != null ? kolom : new String[] { OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE };
        MatrixCursor c = new MatrixCursor(k, 1);
        try {
            File f = berkas(u);
            Object[] isi = new Object[k.length];
            for (int i = 0; i < k.length; i++)
                isi[i] = OpenableColumns.DISPLAY_NAME.equals(k[i]) ? f.getName() : OpenableColumns.SIZE.equals(k[i]) ? (Object) f.length() : null;
            c.addRow(isi);
        } catch (FileNotFoundException e) { /* kosong */ }
        return c;
    }

    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String s, String[] a) { return 0; }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
