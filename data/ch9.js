/* 期末复习提纲 · 第九章 重积分 */
window.QB = window.QB || [];
window.QB.push(
{ id:'o9-1', src:'期末复习提纲', ch:9, chapter:'第九章 重积分', no:'1', type:'fill', topic:'二重积分比较大小',
  stem: String.raw`比较大小：设区域 $D:1\le x\le2,\ 2\le y\le3$，则 $\displaystyle\iint_D (x+y)^2\,\mathrm{d}\sigma$ ______ $\displaystyle\iint_D (x+y)^3\,\mathrm{d}\sigma$ .`,
  answer: String.raw`$<$`,
  accept:['<','＜','小于','lt'],
  analysis:[
    String.raw`在 $D$ 上，$x\ge1,\ y\ge2$，故 $x+y\ge3>1$。`,
    String.raw`于是 $(x+y)^3=(x+y)^2\cdot(x+y)\ge3(x+y)^2>(x+y)^2$，且等号不成立。`,
    String.raw`由二重积分的比较性质，$\iint_D(x+y)^2\,\mathrm{d}\sigma<\iint_D(x+y)^3\,\mathrm{d}\sigma$，填“$<$”。`
  ], diff:1 },

{ id:'o9-2', src:'期末复习提纲', ch:9, chapter:'第九章 重积分', no:'2', type:'fill', topic:'交换积分次序',
  stem: String.raw`交换积分次序：$\displaystyle\int_0^1\mathrm{d}x\int_0^x f(x,y)\,\mathrm{d}y=$ ______ .`,
  answer: String.raw`$\displaystyle\int_0^1\mathrm{d}y\int_y^1 f(x,y)\,\mathrm{d}x$`,
  accept:['int_0^1 dy int_y^1 f(x,y) dx','∫_0^1 dy ∫_y^1 f(x,y) dx'],
  analysis:[
    String.raw`原积分区域：$0\le x\le1$，$0\le y\le x$，即由 $y=0$、$x=1$、$y=x$ 围成的三角形。`,
    String.raw`改写成先对 $x$ 积分：$0\le y\le1$，$y\le x\le1$。`,
    String.raw`故 $\displaystyle\int_0^1\mathrm{d}x\int_0^xf(x,y)\,\mathrm{d}y=\int_0^1\mathrm{d}y\int_y^1f(x,y)\,\mathrm{d}x$。`
  ], diff:2 },

{ id:'o9-3', src:'期末复习提纲', ch:9, chapter:'第九章 重积分', no:'3', type:'calc', topic:'二重积分（直角坐标）',
  stem: String.raw`计算 $\displaystyle\iint_D (2x+y)\,\mathrm{d}x\,\mathrm{d}y$，其中 $D$ 是由 $y=\dfrac{2}{x}$，$y=x$，$y=1$ 所围成的图形.`,
  answer: String.raw`$\dfrac{8-4\sqrt2}{3}$`,
  analysis:[
    String.raw`联立 $y=\dfrac2x$ 与 $y=x$ 得 $x=\sqrt2$（$x>0$）；$y=1$ 与 $y=x$ 交于 $(1,1)$，$y=1$ 与 $y=\dfrac2x$ 交于 $(2,1)$。`,
    String.raw`区域可写成：$1\le y\le\sqrt2$，左边界 $x=y$，右边界 $x=\dfrac2y$。`,
    String.raw`$\displaystyle\iint_D(2x+y)\,\mathrm{d}x\,\mathrm{d}y=\int_1^{\sqrt2}\mathrm{d}y\int_y^{2/y}(2x+y)\,\mathrm{d}x$。`,
    String.raw`内层：$\left[x^2+xy\right]_y^{2/y}=\left(\dfrac{4}{y^2}+2\right)-2y^2$。`,
    String.raw`$\displaystyle=\int_1^{\sqrt2}\left(\frac{4}{y^2}+2-2y^2\right)\mathrm{d}y=\left[-\frac4y+2y-\frac23y^3\right]_1^{\sqrt2}$`,
    String.raw`$=\left(-2\sqrt2+2\sqrt2-\dfrac{4\sqrt2}{3}\right)-\left(-4+2-\dfrac23\right)=-\dfrac{4\sqrt2}{3}+\dfrac83=\dfrac{8-4\sqrt2}{3}$。`
  ], diff:2 },

{ id:'o9-4', src:'期末复习提纲', ch:9, chapter:'第九章 重积分', no:'4', type:'calc', topic:'二重积分（直角坐标）',
  stem: String.raw`计算 $\displaystyle\iint_D xy^2\,\mathrm{d}x\,\mathrm{d}y$，其中 $D$ 是由 $y=x$，$y=2x$，$y=1$ 所围成的图形.`,
  answer: String.raw`$\dfrac{3}{40}$`,
  analysis:[
    String.raw`区域：$0\le y\le1$，$\dfrac y2\le x\le y$（直线 $y=x$、$y=2x$ 与 $y=1$ 围成）。`,
    String.raw`$\displaystyle\iint_Dxy^2\mathrm{d}x\mathrm{d}y=\int_0^1\mathrm{d}y\int_{y/2}^{y}xy^2\,\mathrm{d}x=\int_0^1y^2\left[\frac{x^2}{2}\right]_{y/2}^{y}\mathrm{d}y$。`,
    String.raw`$\displaystyle=\int_0^1y^2\cdot\frac12\left(y^2-\frac{y^2}{4}\right)\mathrm{d}y=\frac38\int_0^1y^4\mathrm{d}y=\frac38\cdot\frac15=\frac{3}{40}$。`
  ], diff:1 },

{ id:'o9-5', src:'期末复习提纲', ch:9, chapter:'第九章 重积分', no:'5', type:'calc', topic:'二重积分（直角坐标）',
  stem: String.raw`计算二重积分 $\displaystyle\iint_D\frac{\mathrm{d}x\,\mathrm{d}y}{1+y^2}$，其中 $D$ 由直线 $y=x$，$y=2x$ 与 $y=2$ 所围成.`,
  answer: String.raw`$\dfrac14\ln5$`,
  analysis:[
    String.raw`区域：$0\le y\le2$，$\dfrac y2\le x\le y$。`,
    String.raw`被积函数与 $x$ 无关，先对 $x$ 积分：$\displaystyle\int_0^2\mathrm{d}y\int_{y/2}^{y}\frac{\mathrm{d}x}{1+y^2}=\int_0^2\frac{y-\frac y2}{1+y^2}\,\mathrm{d}y$。`,
    String.raw`$\displaystyle=\frac12\int_0^2\frac{y}{1+y^2}\,\mathrm{d}y=\frac12\cdot\frac12\big[\ln(1+y^2)\big]_0^2=\frac14\ln5$。`,
    String.raw`注意：$\displaystyle\int_0^2\frac{y}{1+y^2}\mathrm{d}y=\frac12\ln5$，故结果为 $\dfrac14\ln5$。`
  ], diff:1 },

{ id:'o9-6', src:'期末复习提纲', ch:9, chapter:'第九章 重积分', no:'6', type:'calc', topic:'二重积分（极坐标）',
  stem: String.raw`设 $D$ 由上半圆 $x^2+y^2=4\ (y\ge0)$ 与 $x$ 轴所围成，计算 $\displaystyle\iint_D (x^2+y^2-2y)\,\mathrm{d}x\,\mathrm{d}y$ .`,
  answer: String.raw`$4\pi-\dfrac{32}{3}$`,
  analysis:[
    String.raw`用极坐标：$0\le r\le2$，$0\le\theta\le\pi$，$\mathrm{d}x\mathrm{d}y=r\,\mathrm{d}r\,\mathrm{d}\theta$。`,
    String.raw`$x^2+y^2-2y=r^2-2r\sin\theta$。`,
    String.raw`$\displaystyle\iint_D(x^2+y^2-2y)\mathrm{d}\sigma=\int_0^\pi\mathrm{d}\theta\int_0^2(r^2-2r\sin\theta)r\,\mathrm{d}r$。`,
    String.raw`$\displaystyle=\int_0^\pi\left[\frac{r^4}{4}-\frac{2\sin\theta}{3}r^3\right]_0^2\mathrm{d}\theta=\int_0^\pi\left(4-\frac{16}{3}\sin\theta\right)\mathrm{d}\theta$。`,
    String.raw`$=4\pi-\dfrac{16}{3}\cdot2=4\pi-\dfrac{32}{3}$。`
  ], diff:2 },

{ id:'o9-7', src:'期末复习提纲', ch:9, chapter:'第九章 重积分', no:'7', type:'calc', topic:'二重积分（极坐标）',
  stem: String.raw`设 $D$ 是环形闭区域：$1\le x^2+y^2\le4$，计算 $\displaystyle\iint_D\frac{\sin(\pi\sqrt{x^2+y^2})}{\sqrt{x^2+y^2}}\,\mathrm{d}x\,\mathrm{d}y$ .`,
  answer: String.raw`$-4$`,
  analysis:[
    String.raw`用极坐标：$1\le r\le2$，$0\le\theta\le2\pi$，$\mathrm{d}x\mathrm{d}y=r\,\mathrm{d}r\,\mathrm{d}\theta$。`,
    String.raw`被积函数 $\dfrac{\sin(\pi r)}{r}$，乘以面积元中的 $r$ 后为 $\sin(\pi r)$。`,
    String.raw`$\displaystyle\iint_D\frac{\sin(\pi r)}{r}\,\mathrm{d}\sigma=\int_0^{2\pi}\mathrm{d}\theta\int_1^2\frac{\sin(\pi r)}{r}\cdot r\,\mathrm{d}r=2\pi\int_1^2\sin(\pi r)\,\mathrm{d}r$。`,
    String.raw`$\displaystyle=2\pi\left[-\frac{\cos(\pi r)}{\pi}\right]_1^2=2\pi\cdot\frac{-1-1}{\pi}=-4$。`
  ], diff:2 },

{ id:'o9-8', src:'期末复习提纲', ch:9, chapter:'第九章 重积分', no:'8', type:'calc', topic:'二重积分（极坐标）',
  stem: String.raw`设 $D$ 由圆 $x^2+y^2=9$ 所围成，计算 $\displaystyle\iint_D\sqrt{x^2+y^2}\,\mathrm{d}x\,\mathrm{d}y$ .`,
  answer: String.raw`$18\pi$`,
  analysis:[
    String.raw`极坐标：$0\le r\le3$，$0\le\theta\le2\pi$。`,
    String.raw`$\displaystyle\iint_D\sqrt{x^2+y^2}\,\mathrm{d}\sigma=\int_0^{2\pi}\mathrm{d}\theta\int_0^3 r\cdot r\,\mathrm{d}r$。`,
    String.raw`$=2\pi\left[\frac{r^3}{3}\right]_0^3=2\pi\cdot9=18\pi$。`
  ], diff:1 }
);
