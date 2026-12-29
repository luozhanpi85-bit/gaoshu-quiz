/* 期末复习提纲 · 第五章 定积分及其应用 */
window.QB = window.QB || [];
window.QB.push(
{ id:'o5-1', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'1', type:'fill', topic:'定积分比较大小',
  stem: String.raw`比较定积分的大小：$\displaystyle\int_0^1 x\,\mathrm{d}x$ ______ $\displaystyle\int_0^1 x^2\,\mathrm{d}x$ .`,
  answer: String.raw`$>$`,
  accept:['>','＞','大于','gt'],
  analysis:[
    String.raw`在积分区间 $(0,1)$ 内，$0<x<1$，两边同乘 $x$ 得 $x>x^2$。`,
    String.raw`由定积分的比较性质：在 $[a,b]$ 上 $f(x)\ge g(x)$，则 $\int_a^b f\,\mathrm{d}x\ge\int_a^b g\,\mathrm{d}x$，故 $\int_0^1 x\,\mathrm{d}x>\int_0^1 x^2\,\mathrm{d}x$。`,
    String.raw`验证：$\int_0^1 x\,\mathrm{d}x=\dfrac12$，$\int_0^1 x^2\,\mathrm{d}x=\dfrac13$，$\dfrac12>\dfrac13$。`
  ], diff:1 },

{ id:'o5-2a', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'2(1)', type:'fill', topic:'定积分计算·奇偶性',
  stem: String.raw`计算 $\displaystyle\int_{-1}^{1}(3+\sin^5 x)\,\mathrm{d}x=$ ______ .`,
  answer: String.raw`$6$`,
  accept:['6'],
  analysis:[
    String.raw`$\sin^5x$ 是奇函数，积分区间 $[-1,1]$ 关于原点对称，故 $\displaystyle\int_{-1}^{1}\sin^5x\,\mathrm{d}x=0$。`,
    String.raw`常数 3 是偶函数：$\displaystyle\int_{-1}^{1}3\,\mathrm{d}x=3\times2=6$。`,
    String.raw`所以原式 $=6+0=6$。`
  ], diff:1 },

{ id:'o5-2b', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'2(2)', type:'fill', topic:'定积分计算·牛顿—莱布尼茨公式',
  stem: String.raw`计算 $\displaystyle\int_{\pi/2}^{\pi}\sin x\,\mathrm{d}x=$ ______ .`,
  answer: String.raw`$1$`,
  accept:['1'],
  analysis:[
    String.raw`$\sin x$ 的一个原函数是 $-\cos x$。`,
    String.raw`$\displaystyle\int_{\pi/2}^{\pi}\sin x\,\mathrm{d}x=\big[-\cos x\big]_{\pi/2}^{\pi}=-\cos\pi-(-\cos\tfrac{\pi}{2})=1-0=1$。`
  ], diff:1 },

{ id:'o5-2c', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'2(3)', type:'fill', topic:'定积分换元法',
  stem: String.raw`计算 $\displaystyle\int_0^1\frac{\mathrm{d}x}{1+\sqrt{x}}=$ ______ .`,
  answer: String.raw`$2-2\ln 2$`,
  accept:['2-2ln2','2-2ln(2)','2-2*ln2','2-2*ln(2)','2-2ln2'],
  analysis:[
    String.raw`令 $t=\sqrt{x}$，则 $x=t^2$，$\mathrm{d}x=2t\,\mathrm{d}t$；$x=0$ 时 $t=0$，$x=1$ 时 $t=1$。`,
    String.raw`原式 $=\displaystyle\int_0^1\frac{2t}{1+t}\,\mathrm{d}t=2\int_0^1\left(1-\frac{1}{1+t}\right)\mathrm{d}t$。`,
    String.raw`$=2\big[t-\ln(1+t)\big]_0^1=2(1-\ln2)=2-2\ln2$。`
  ], diff:2 },

{ id:'o5-2d', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'2(4)', type:'fill', topic:'定积分换元法·凑微分',
  stem: String.raw`计算 $\displaystyle\int_1^2 x e^{x^2}\,\mathrm{d}x=$ ______ .`,
  answer: String.raw`$\dfrac{e^4-e}{2}$`,
  accept:['(e^4-e)/2','(e4-e)/2','(e^4-e)/2','1/2(e^4-e)','0.5(e^4-e)','(e^4-e)/2'],
  analysis:[
    String.raw`凑微分：$x\,\mathrm{d}x=\dfrac12\,\mathrm{d}(x^2)$。`,
    String.raw`$\displaystyle\int_1^2xe^{x^2}\mathrm{d}x=\frac12\int_1^2e^{x^2}\mathrm{d}(x^2)=\frac12\big[e^{x^2}\big]_1^2=\frac12(e^4-e)$。`
  ], diff:1 },

{ id:'o5-2e', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'2(5)', type:'fill', topic:'定积分换元法',
  stem: String.raw`计算 $\displaystyle\int_0^4\frac{\mathrm{d}x}{1+\sqrt{x}}=$ ______ .`,
  answer: String.raw`$4-2\ln 3$`,
  accept:['4-2ln3','4-2ln(3)','4-2*ln3','4-2*ln(3)'],
  analysis:[
    String.raw`令 $t=\sqrt x$，$\mathrm{d}x=2t\,\mathrm{d}t$，$x:0\to4$ 对应 $t:0\to2$。`,
    String.raw`原式 $=\displaystyle\int_0^2\frac{2t}{1+t}\mathrm{d}t=2\int_0^2\left(1-\frac{1}{1+t}\right)\mathrm{d}t$。`,
    String.raw`$=2\big[t-\ln(1+t)\big]_0^2=2(2-\ln3)=4-2\ln3$。`
  ], diff:2 },

{ id:'o5-2f', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'2(6)', type:'fill', topic:'定积分的几何意义',
  stem: String.raw`计算 $\displaystyle\int_0^2\sqrt{4-x^2}\,\mathrm{d}x=$ ______ .`,
  answer: String.raw`$\pi$`,
  accept:['pi','π','pi'],
  analysis:[
    String.raw`$y=\sqrt{4-x^2}$ 是圆心在原点、半径 $2$ 的上半圆。`,
    String.raw`积分 $\int_0^2\sqrt{4-x^2}\,\mathrm{d}x$ 表示第一象限内四分之一圆的面积：$\dfrac14\pi\cdot2^2=\pi$。`
  ], diff:1 },

{ id:'o5-3', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'3', type:'fill', topic:'反常积分',
  stem: String.raw`计算 $\displaystyle\int_1^{+\infty}\frac{1}{x^3}\,\mathrm{d}x=$ ______ .`,
  answer: String.raw`$\dfrac12$`,
  accept:['1/2','0.5'],
  analysis:[
    String.raw`$\displaystyle\int_1^{+\infty}x^{-3}\mathrm{d}x=\lim_{b\to+\infty}\int_1^b x^{-3}\mathrm{d}x=\lim_{b\to+\infty}\left[-\frac{1}{2x^2}\right]_1^b$。`,
    String.raw`$=\lim_{b\to+\infty}\left(-\frac{1}{2b^2}+\frac12\right)=\frac12$，故该反常积分收敛，值为 $\dfrac12$。`
  ], diff:1 },

{ id:'o5-4a', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'4(1)', type:'fill', topic:'变限积分求导',
  stem: String.raw`计算 $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_1^x\ln t\,\mathrm{d}t=$ ______ .`,
  answer: String.raw`$\ln x$`,
  accept:['lnx','ln(x)','ln x'],
  analysis:[
    String.raw`变限积分求导公式：$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_a^x f(t)\,\mathrm{d}t=f(x)$（$f$ 连续）。`,
    String.raw`这里 $f(t)=\ln t$，故结果为 $\ln x$。`
  ], diff:1 },

{ id:'o5-4b', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'4(2)', type:'fill', topic:'变限积分求导',
  stem: String.raw`计算 $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_x^{3}\sin 3t\,\mathrm{d}t=$ ______ .`,
  answer: String.raw`$-\sin 3x$`,
  accept:['-sin3x','-sin(3x)','-sin 3x'],
  analysis:[
    String.raw`公式：$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{\varphi(x)}^{b}f(t)\,\mathrm{d}t=-f(\varphi(x))\,\varphi'(x)$。`,
    String.raw`这里 $\varphi(x)=x$，$f(t)=\sin3t$，故原式 $=-\sin3x\cdot1=-\sin3x$。`
  ], diff:1 },

{ id:'o5-5', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'5', type:'fill', topic:'变限积分求导',
  stem: String.raw`已知 $F(x)=\displaystyle\int_0^x\frac{\sin t}{t}\,\mathrm{d}t$，则 $F'\left(\dfrac{\pi}{2}\right)=$ ______ .`,
  answer: String.raw`$\dfrac{2}{\pi}$`,
  accept:['2/pi','2/π','2/pi'],
  analysis:[
    String.raw`由变限积分求导公式，$F'(x)=\dfrac{\sin x}{x}$（$x\ne0$）。`,
    String.raw`代入 $x=\dfrac{\pi}{2}$：$F'\left(\dfrac{\pi}{2}\right)=\dfrac{\sin(\pi/2)}{\pi/2}=\dfrac{1}{\pi/2}=\dfrac{2}{\pi}$。`
  ], diff:1 },

{ id:'o5-6', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'6', type:'fill', topic:'洛必达法则·变限积分',
  stem: String.raw`计算 $\displaystyle\lim_{x\to0}\frac{\int_0^x\sin t^2\,\mathrm{d}t}{x^3}=$ ______ .`,
  answer: String.raw`$\dfrac13$`,
  accept:['1/3','0.333'],
  analysis:[
    String.raw`这是 $\dfrac00$ 型未定式，用洛必达法则。`,
    String.raw`$\displaystyle\lim_{x\to0}\frac{\int_0^x\sin t^2\,\mathrm{d}t}{x^3}=\lim_{x\to0}\frac{\sin x^2}{3x^2}$。`,
    String.raw`由等价无穷小 $\sin x^2\sim x^2$，得 $\displaystyle\lim_{x\to0}\frac{x^2}{3x^2}=\frac13$。`
  ], diff:2 },

{ id:'o5-7', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'7', type:'calc', topic:'定积分求面积与旋转体体积',
  stem: String.raw`计算由抛物线 $y=x^2$、双曲线 $y=\dfrac{1}{x}$ 和直线 $x=2$ 所围成的平面图形的面积，并求该图形绕 $x$ 轴旋转一周所得的旋转体的体积.`,
  answer: String.raw`面积 $S=\dfrac73-\ln 2$，体积 $V=\dfrac{57\pi}{10}$`,
  analysis:[
    String.raw`先求交点：令 $x^2=\dfrac1x$，得 $x=1$（$x>0$），故积分区间为 $[1,2]$。`,
    String.raw`在 $[1,2]$ 上 $x^2\ge\dfrac1x$，上边界 $y=x^2$，下边界 $y=\dfrac1x$。`,
    String.raw`面积 $S=\displaystyle\int_1^2\left(x^2-\frac1x\right)\mathrm{d}x=\left[\frac{x^3}{3}-\ln x\right]_1^2=\left(\frac83-\ln2\right)-\frac13=\frac73-\ln2$。`,
    String.raw`绕 $x$ 轴旋转：外半径 $x^2$，内半径 $\dfrac1x$，$V=\pi\displaystyle\int_1^2\left(x^4-\frac{1}{x^2}\right)\mathrm{d}x$。`,
    String.raw`$=\pi\left[\frac{x^5}{5}+\frac1x\right]_1^2=\pi\left(\frac{32}{5}+\frac12-\frac15-1\right)=\pi\left(\frac{31}{5}-\frac12\right)=\frac{57\pi}{10}$。`
  ], diff:2 },

{ id:'o5-8', src:'期末复习提纲', ch:5, chapter:'第五章 定积分及其应用', no:'8', type:'calc', topic:'定积分求面积与旋转体体积',
  stem: String.raw`计算由曲线 $y=x^2$ 和曲线 $y=x+2$ 所围成的平面图形的面积，并求该图形绕 $x$ 轴旋转一周所得的旋转体的体积.`,
  answer: String.raw`面积 $S=\dfrac92$，体积 $V=\dfrac{72\pi}{5}$`,
  analysis:[
    String.raw`联立 $x^2=x+2$：$x^2-x-2=0$，得 $x=-1$ 或 $x=2$，交点为 $(-1,1)$、$(2,4)$。`,
    String.raw`在 $[-1,2]$ 上 $x+2\ge x^2$，故 $S=\displaystyle\int_{-1}^{2}(x+2-x^2)\,\mathrm{d}x$。`,
    String.raw`$=\left[\frac{x^2}{2}+2x-\frac{x^3}{3}\right]_{-1}^{2}=\left(2+4-\frac83\right)-\left(\frac12-2+\frac13\right)=\frac{10}{3}+\frac{7}{6}=\frac92$。`,
    String.raw`绕 $x$ 轴：$V=\pi\displaystyle\int_{-1}^{2}\big[(x+2)^2-x^4\big]\mathrm{d}x$。`,
    String.raw`$=\pi\left[\frac{(x+2)^3}{3}-\frac{x^5}{5}\right]_{-1}^{2}=\pi\left(\frac{64}{3}-\frac{32}{5}-\frac13+\frac15\right)=\pi\left(21-\frac{31}{5}\right)=\frac{72\pi}{5}$。`
  ], diff:2 }
);
