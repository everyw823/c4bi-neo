export const S = {
    dot: (ctx,r) => {
        ctx.arc(0, 0, r, 0, 2 * Math.PI, false);
    },

    square: (ctx,w) => {
        ctx.rect(-w / 2, -w / 2, w, w);
    },

    star: (ctx,points, r1, r2) => {
        var p = points;
        var angle = 360 / p;

        var R = r1;
        var r = r2;

        for (var i = 0; i < p; i++) {

            ctx.lineTo(Math.cos((18 + i * angle) / 180 * Math.PI) * R, -Math.sin((18 + i * angle) / 180 * Math.PI) * R);
            ctx.lineTo(Math.cos((54 + i * angle) / 180 * Math.PI) * r, -Math.sin((54 + i * angle) / 180 * Math.PI) * r);
        }
        ctx.closePath();


    },
    
    vrm: (ctx) => {
        ctx.beginPath();
        ctx.lineWidth = 0.000000;
        ctx.moveTo(31.930000, 11.870000);
        ctx.lineTo(21.760000, 0.620000);
        ctx.bezierCurveTo(20.610000, -0.650000, 18.500000, 0.160000, 18.500000, 1.880000);
        ctx.lineTo(18.500000, 13.130000);
        ctx.bezierCurveTo(18.500000, 14.160000, 19.340000, 15.000000, 20.370000, 15.000000);
        ctx.lineTo(30.540000, 15.000000);
        ctx.bezierCurveTo(32.160000, 15.000000, 33.020000, 13.080000, 31.930000, 11.870000);
        ctx.closePath();
        ctx.fill();

        // #path2
        ctx.beginPath();
        ctx.lineWidth = 0.000000;
        ctx.moveTo(0.490000, 11.870000);
        ctx.lineTo(10.660000, 0.620000);
        ctx.bezierCurveTo(11.810000, -0.650000, 13.920000, 0.160000, 13.920000, 1.880000);
        ctx.lineTo(13.920000, 13.130000);
        ctx.bezierCurveTo(13.920000, 14.160000, 13.080000, 15.000000, 12.050000, 15.000000);
        ctx.lineTo(1.880000, 15.000000);
        ctx.bezierCurveTo(0.260000, 15.000000, -0.600000, 13.080000, 0.490000, 11.870000);
        ctx.closePath();
        ctx.fill();

        // #path3
        ctx.beginPath();
        ctx.lineWidth = 0.000000;
        ctx.moveTo(28.560000, 15.000000);
        ctx.lineTo(4.440000, 15.000000);
        ctx.bezierCurveTo(2.270000, 15.000000, 0.500000, 16.760000, 0.500000, 18.940000);
        ctx.lineTo(0.500000, 29.070000);
        ctx.bezierCurveTo(0.500000, 31.240000, 2.260000, 33.010000, 4.440000, 33.010000);
        ctx.lineTo(28.570000, 33.010000);
        ctx.bezierCurveTo(30.740000, 33.010000, 32.510000, 31.250000, 32.510000, 29.070000);
        ctx.lineTo(32.510000, 18.940000);
        ctx.bezierCurveTo(32.510000, 16.770000, 30.750000, 15.000000, 28.570000, 15.000000);
        ctx.closePath();
        ctx.moveTo(29.000000, 26.060000);
        ctx.bezierCurveTo(29.000000, 28.230000, 27.240000, 30.000000, 25.060000, 30.000000);
        ctx.lineTo(20.930000, 30.000000);
        ctx.bezierCurveTo(18.760000, 30.000000, 16.990000, 28.240000, 16.990000, 26.060000);
        ctx.lineTo(16.990000, 21.930000);
        ctx.bezierCurveTo(16.990000, 19.760000, 18.750000, 17.990000, 20.930000, 17.990000);
        ctx.lineTo(25.060000, 17.990000);
        ctx.bezierCurveTo(27.230000, 17.990000, 29.000000, 19.750000, 29.000000, 21.930000);
        ctx.lineTo(29.000000, 26.060000);
        ctx.closePath();
        ctx.fill();

        // #g4

        // #circle3
        ctx.beginPath();
        ctx.lineWidth = 0.000000;
        ctx.arc(21.000000, 22.000000, 1.000000, 0.000000, 6.28318531, 1);
        ctx.fill();

        // #circle4
        ctx.beginPath();
        ctx.lineWidth = 0.000000;
        ctx.arc(25.000000, 26.000000, 1.000000, 0.000000, 6.28318531, 1);
        ctx.fill();

        // #path4
        ctx.beginPath();
        ctx.lineWidth = 0.000000;
        ctx.moveTo(1.570000, 44.870000);
        ctx.lineTo(11.740000, 33.620000);
        ctx.bezierCurveTo(12.890000, 32.350000, 15.000000, 33.160000, 15.000000, 34.880000);
        ctx.lineTo(15.000000, 46.130000);
        ctx.bezierCurveTo(15.000000, 47.160000, 14.160000, 48.000000, 13.130000, 48.000000);
        ctx.lineTo(2.960000, 48.000000);
        ctx.bezierCurveTo(1.340000, 48.000000, 0.480000, 46.080000, 1.570000, 44.870000);
        ctx.closePath();
        ctx.fill();

        // #g6

        // #circle5
        ctx.beginPath();
        ctx.miterLimit = 10;
        ctx.lineWidth = 3.000000;
        ctx.arc(28.500000, 41.500000, 1.000000, 0.000000, 6.28318531, 1);
        ctx.fill();
        ctx.stroke();

        // #circle6
        ctx.beginPath();
        ctx.miterLimit = 10;
        ctx.lineWidth = 3.000000;
        ctx.arc(24.500000, 45.500000, 1.000000, 0.000000, 6.28318531, 1);
        ctx.fill();
        ctx.stroke();
    }
}