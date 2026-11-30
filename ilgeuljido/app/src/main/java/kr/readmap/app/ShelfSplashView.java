package kr.readmap.app;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.BitmapShader;
import android.graphics.Canvas;
import android.graphics.Matrix;
import android.graphics.Paint;
import android.graphics.Shader;
import android.view.View;

/** Keeps the shelf and title together at every aspect ratio. */
final class ShelfSplashView extends View {
    private final Bitmap artwork;
    private final BitmapShader background;
    private final Matrix placement = new Matrix();
    private final Paint paint = new Paint(Paint.FILTER_BITMAP_FLAG | Paint.DITHER_FLAG);

    ShelfSplashView(Context context) {
        super(context);
        artwork = BitmapFactory.decodeResource(getResources(), R.drawable.shelf_welcome);
        background = new BitmapShader(artwork, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP);
        paint.setShader(background);
        setClickable(true);
        setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_YES);
        setContentDescription(context.getApplicationInfo().loadLabel(context.getPackageManager()));
    }

    @Override protected void onSizeChanged(int width, int height, int oldWidth, int oldHeight) {
        float maxWidth = 480f * getResources().getDisplayMetrics().density;
        float scale = Math.min(Math.min(width, maxWidth) / artwork.getWidth(),
                height / (artwork.getHeight() * 0.84f));
        placement.setScale(scale, scale);
        placement.postTranslate((width - artwork.getWidth() * scale) / 2f,
                (height - artwork.getHeight() * scale) / 2f);
        background.setLocalMatrix(placement);
    }

    @Override protected void onDraw(Canvas canvas) {
        canvas.drawRect(0, 0, getWidth(), getHeight(), paint);
    }
}
