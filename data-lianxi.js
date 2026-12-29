/* 综合练习（老师发的《练习.pdf》+《练习参考答案.pdf》） */
window.QB = window.QB || [];
window.QB.push(
{
  id: 'lx-1-1', src: '综合练习', sec: '一、填空题', no: '1', type: 'fill', topic: '定积分',
  stem: String.raw`计算 $\displaystyle\int_0^1 (1+x+\sin x)\,\mathrm{d}x=$ ______ .`,
  answer: String.raw`$\dfrac{5}{2}-\cos 1$`,
  accept: ['5/2-cos1', '2.5-cos1', '(5/2)-cos1', '5/2-cos(1)'],
  analysis: [
    String.raw`被积函数 $1+x+\sin x$ 的一个原函数为 $x+\dfrac{x^2}{2}-\cos x$。`,
    String.raw`由牛顿—莱布尼茨公式：$\displaystyle\int_0^1(1+x+\sin x)\,\mathrm{d}x=\left[x+\dfrac{x^2}{2}-\cos x\right]_0^1$。`,
    String.raw`$=\left(1+\dfrac12-\cos 1\right)-\left(0+0-\cos 0\right)=\left(\dfrac32-\cos 1\right)+1=\dfrac52-\cos 1$。`
  ], diff: 1
},
{
  id: 'lx-1-2', src: '综合练习', sec: '一、填空题', no: '2', type: 'fill', topic: '定积分比较大小',
  stem: String.raw`比较积分的大小：$\displaystyle\int_1^{e}\ln x\,\mathrm{d}x$ ______ $\displaystyle\int_1^{e} x\,\mathrm{d}x$ .`,
  answer: String.raw`$<$`,
  accept: ['<', '＜', '小于', 'lt'],
  analysis: [
    String.raw`在积分区间 $[1,e]$ 上，$\ln x\le 1<x$，即被积函数 $\ln x<x$ 恒成立。`,
    String.raw`由定积分比较性质（$a<b$，$f(x)<g(x)$ 时 $\int_a^b f<\int_a^b g$），得 $\displaystyle\int_1^e\ln x\,\mathrm{d}x<\int_1^e x\,\mathrm{d}x$。`,
    String.raw`验证：$\int_1^e\ln x\,\mathrm{d}x=1$，$\int_1^e x\,\mathrm{d}x=\dfrac{e^2-1}{2}\approx3.19$，确实前者小。`
  ], diff: 1
},
{
  id: 'lx-1-3', src: '综合练习', sec: '一、填空题', no: '3', type: 'fill', topic: '变限积分求导',
  stem: String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_x^{2} t^2\,\mathrm{d}t=$ ______ .`,
  answer: String.raw`$-x^2$`,
  accept: ['-x^2', '-x²', '−x^2', '-x^2'],
  analysis: [
    String.raw`方法一（直接算出再求导）：$\int_x^2 t^2\mathrm{d}t=\dfrac{8}{3}-\dfrac{x^3}{3}$，求导得 $-x^2$。`,
    String.raw`方法二（变限积分求导公式）：$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{\varphi(x)}^{\psi(x)}f(t)\,\mathrm{d}t=f(\psi)\psi'-f(\varphi)\varphi'$。`,
    String.raw`这里 $\psi(x)=2$（常数，$\psi'=0$），$\varphi(x)=x$，故原式 $=0-x^2\cdot1=-x^2$。`
  ], diff: 1
},
{
  id: 'lx-1-4', src: '综合练习', sec: '一、填空题', no: '4(1)', type: 'fill', topic: '可分离变量微分方程',
  stem: String.raw`微分方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=e^{-y}\cos x$ 的通解为 ______ .`,
  answer: String.raw`$e^{y}=\sin x+C$（即 $y=\ln(\sin x+C)$）`,
  accept: ['e^y=sinx+c', 'y=ln(sinx+c)', 'y=ln(sin x+c)', 'e^y=sin(x)+c'],
  analysis: [
    String.raw`这是可分离变量的方程：$e^{y}\,\mathrm{d}y=\cos x\,\mathrm{d}x$。`,
    String.raw`两边积分：$\displaystyle\int e^{y}\mathrm{d}y=\int\cos x\,\mathrm{d}x$，得 $e^{y}=\sin x+C$。`,
    String.raw`故通解为 $e^{y}=\sin x+C$，也可写成 $y=\ln(\sin x+C)$。`
  ], diff: 1
},
{
  id: 'lx-1-5', src: '综合练习', sec: '一、填空题', no: '4(2)', type: 'fill', topic: '可分离变量微分方程',
  stem: String.raw`上题方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=e^{-y}\cos x$ 满足初始条件 $y|_{x=0}=1$ 的特解为 ______ .`,
  answer: String.raw`$e^{y}=\sin x+e$（即 $y=\ln(\sin x+e)$）`,
  accept: ['e^y=sinx+e', 'y=ln(sinx+e)', 'y=ln(sin x+e)', 'e^y=sin(x)+e'],
  analysis: [
    String.raw`将 $x=0,\ y=1$ 代入通解 $e^{y}=\sin x+C$：$e^{1}=\sin 0+C$，得 $C=e$。`,
    String.raw`故特解为 $e^{y}=\sin x+e$，即 $y=\ln(\sin x+e)$。`
  ], diff: 1
},
{
  id: 'lx-1-6', src: '综合练习', sec: '一、填空题', no: '5', type: 'fill', topic: '向量垂直',
  stem: String.raw`若 $\vec a=(1,m,3)$ 与 $\vec b=(4,-2,-1)$ 且 $\vec a\perp\vec b$，则 $m=$ ______ .`,
  answer: String.raw`$\dfrac{1}{2}$`,
  accept: ['1/2', '0.5', '½'],
  analysis: [
    String.raw`$\vec a\perp\vec b\iff \vec a\cdot\vec b=0$。`,
    String.raw`$\vec a\cdot\vec b=1\times4+m\times(-2)+3\times(-1)=4-2m-3=1-2m$。`,
    String.raw`令 $1-2m=0$，得 $m=\dfrac12$。`
  ], diff: 1
},
{
  id: 'lx-1-7', src: '综合练习', sec: '一、填空题', no: '6', type: 'fill', topic: '向量积与面积',
  stem: String.raw`若 $\vec a=(1,-2,3)$ 与 $\vec b=(2,-3,-4)$，则以 $\vec a$、$\vec b$ 为两边的三角形的面积 $=$ ______ .`,
  answer: String.raw`$\dfrac{\sqrt{390}}{2}$`,
  accept: ['sqrt390/2', 'sqrt(390)/2', '√390/2', '√(390)/2', 'sqrt390/2', '390^0.5/2', 'sqrt390/2.0'],
  analysis: [
    String.raw`$\vec a\times\vec b=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&-2&3\\2&-3&-4\end{vmatrix}=\big((-2)(-4)-3(-3),\ 3\cdot2-1\cdot(-4),\ 1\cdot(-3)-(-2)\cdot2\big)=(17,10,1)$。`,
    String.raw`$|\vec a\times\vec b|=\sqrt{17^2+10^2+1^2}=\sqrt{390}$。`,
    String.raw`三角形面积 $S=\dfrac12|\vec a\times\vec b|=\dfrac{\sqrt{390}}{2}$。`
  ], diff: 2
},
{
  id: 'lx-1-8', src: '综合练习', sec: '一、填空题', no: '7', type: 'fill', topic: '空间直线方程',
  stem: String.raw`过点 $(1,0,2)$ 且与平面 $x+2y-4z=0$ 垂直的直线方程为 ______ .`,
  answer: String.raw`$\dfrac{x-1}{1}=\dfrac{y}{2}=\dfrac{z-2}{-4}$`,
  accept: ['(x-1)/1=y/2=(z-2)/-4', '(x-1)/1=y/2=(z-2)/(-4)', '(x-1)=y/2=(z-2)/-4', '(x-1)/1=(y-0)/2=(z-2)/-4'],
  analysis: [
    String.raw`直线与平面垂直 $\Rightarrow$ 直线的方向向量 $\vec s$ 平行于平面的法向量 $\vec n=(1,2,-4)$，取 $\vec s=(1,2,-4)$。`,
    String.raw`由直线的点向式方程：$\dfrac{x-1}{1}=\dfrac{y-0}{2}=\dfrac{z-2}{-4}$。`
  ], diff: 1
},
{
  id: 'lx-1-9', src: '综合练习', sec: '一、填空题', no: '8', type: 'fill', topic: '旋转曲面',
  stem: String.raw`$xOy$ 平面上曲线 $x^2-2y^2=1$ 绕 $y$ 轴旋转一周所得旋转曲面方程为 ______ .`,
  answer: String.raw`$x^2+z^2-2y^2=1$`,
  accept: ['x^2+z^2-2y^2=1', 'x²+z²-2y²=1', 'x^2-2y^2+z^2=1'],
  analysis: [
    String.raw`曲线绕 $y$ 轴旋转时，曲面上点的 $y$ 坐标不变，$x$ 坐标变为 $\pm\sqrt{x^2+z^2}$。`,
    String.raw`把曲线方程中的 $x^2$ 换成 $x^2+z^2$，得 $x^2+z^2-2y^2=1$。`
  ], diff: 1
},
{
  id: 'lx-2-1', src: '综合练习', sec: '二、选择题', no: '1', type: 'choice', topic: '微分方程的阶',
  stem: String.raw`微分方程 $5x^4y'+xy''-2y'''=0$ 的阶数是（　）`,
  options: [String.raw`1`, String.raw`2`, String.raw`3`, String.raw`4`],
  answer: 'C',
  analysis: [
    String.raw`微分方程的阶数 = 方程中出现的最高阶导数的阶数。`,
    String.raw`方程中最高阶导数是 $y'''$（三阶），故为三阶微分方程，选 C。`
  ], diff: 1
},
{
  id: 'lx-2-2', src: '综合练习', sec: '二、选择题', no: '2', type: 'choice', topic: '向量的模',
  stem: String.raw`当 $\vec a$ 与 $\vec b$ 满足 ______ 时，有 $|\vec a+\vec b|=|\vec a|+|\vec b|$。`,
  options: [String.raw`$\vec a\perp\vec b$`, String.raw`$\vec a=\lambda\vec b$（$\lambda$ 为常数）`, String.raw`$\vec a\parallel\vec b$`, String.raw`$\vec a\cdot\vec b=|\vec a||\vec b|$`],
  answer: 'D',
  analysis: [
    String.raw`$|\vec a+\vec b|^2=|\vec a|^2+2\vec a\cdot\vec b+|\vec b|^2$，$\big(|\vec a|+|\vec b|\big)^2=|\vec a|^2+2|\vec a||\vec b|+|\vec b|^2$。`,
    String.raw`两式相等 $\iff\vec a\cdot\vec b=|\vec a||\vec b|$（即 $\vec a,\vec b$ 同向共线）。`,
    String.raw`B、C 中 $\lambda$ 可正可负，反向时不成立；A 是垂直（点积为 0）；故选 D。`
  ], diff: 2
},
{
  id: 'lx-2-3', src: '综合练习', sec: '二、选择题', no: '3', type: 'choice', topic: '平面方程',
  stem: String.raw`下列哪个平面过 $y$ 轴（　）`,
  options: [String.raw`$x+y+z=1$`, String.raw`$x+y+z=0$`, String.raw`$x+z=0$`, String.raw`$x+z=1$`],
  answer: 'C',
  analysis: [
    String.raw`平面过 $y$ 轴 $\iff$ 过原点且法向量垂直于 $y$ 轴（即 $B=0$），平面方程形如 $Ax+Cz=0$。`,
    String.raw`原点代入：A、D 的常数项为 1，不过原点，排除；B、C 过原点。`,
    String.raw`B 的法向量 $(1,1,1)$ 中 $B=1\ne0$，不过 $y$ 轴；C 的法向量 $(1,0,1)$ 中 $B=0$，过 $y$ 轴。选 C。`
  ], diff: 1
},
{
  id: 'lx-2-4', src: '综合练习', sec: '二、选择题', no: '4', type: 'choice', topic: '多元函数极限',
  stem: String.raw`已知函数 $f(x,y)=\dfrac{xy}{x^2+y^2}$，则 $f(x,y)$ 在点 $(0,0)$ 处满足（　）`,
  options: [String.raw`极限存在`, String.raw`连续`, String.raw`极限不存在`, String.raw`可微`],
  answer: 'C',
  analysis: [
    String.raw`令 $(x,y)$ 沿直线 $y=kx$ 趋于 $(0,0)$：$f(x,kx)=\dfrac{kx^2}{(1+k^2)x^2}=\dfrac{k}{1+k^2}$，随 $k$ 变化而不同。`,
    String.raw`沿不同路径极限不同，故 $\lim\limits_{(x,y)\to(0,0)}f(x,y)$ 不存在。`,
    String.raw`极限不存在 $\Rightarrow$ 在 $(0,0)$ 不连续、不可微，选 C。`
  ], diff: 2
},
{
  id: 'lx-2-5', src: '综合练习', sec: '二、选择题', no: '5', type: 'choice', topic: '偏导数与连续',
  stem: String.raw`设 $f(x,y)$ 在点 $(x_0,y_0)$ 处的偏导数存在，则 $f(x,y)$ 在该点处（　）`,
  options: [String.raw`极限存在`, String.raw`连续`, String.raw`可微`, String.raw`以上结论均不成立`],
  answer: 'D',
  analysis: [
    String.raw`偏导数存在只保证沿 $x$ 轴、$y$ 轴两个方向的变化率存在，推不出极限存在、连续或可微。`,
    String.raw`反例：$f(x,y)=\dfrac{xy}{x^2+y^2}\ (x,y)\ne(0,0)$，$f(0,0)=0$。在 $(0,0)$ 处 $f_x(0,0)=f_y(0,0)=0$ 都存在，但极限不存在、不连续、不可微。`,
    String.raw`故选 D。`
  ], diff: 2
},
{
  id: 'lx-3-1', src: '综合练习', sec: '三、定积分与微分方程计算题', no: '1', type: 'calc', topic: '洛必达法则与变限积分',
  stem: String.raw`求极限 $\displaystyle\lim_{x\to0}\frac{\int_0^x \sin t^2\,\mathrm{d}t}{\tan^3 x}$ .`,
  answer: String.raw`$\dfrac{1}{3}$`,
  analysis: [
    String.raw`这是 $\dfrac00$ 型未定式，用洛必达法则（分子分母都可导，分母导数 $3\tan^2x\sec^2x\ne0$）。`,
    String.raw`$\displaystyle\lim_{x\to0}\frac{\int_0^x\sin t^2\,\mathrm{d}t}{\tan^3x}=\lim_{x\to0}\frac{\sin x^2}{3\tan^2x\cdot\sec^2x}$。`,
    String.raw`当 $x\to0$ 时，$\sin x^2\sim x^2$，$\tan x\sim x$，$\sec^2x\to1$，故原式 $=\displaystyle\lim_{x\to0}\frac{x^2}{3x^2}=\frac13$。`
  ], diff: 2
},
{
  id: 'lx-3-2', src: '综合练习', sec: '三、定积分与微分方程计算题', no: '2', type: 'calc', topic: '定积分求面积',
  stem: String.raw`求曲线 $y=x^3$，$y=2x$ 在第一象限所围图形的面积.`,
  answer: String.raw`$1$`,
  analysis: [
    String.raw`联立 $x^3=2x$ 得 $x=0$ 或 $x=\pm\sqrt2$；第一象限取 $x\in[0,\sqrt2]$。`,
    String.raw`在 $(0,\sqrt2)$ 上 $2x>x^3$，故 $S=\displaystyle\int_0^{\sqrt2}(2x-x^3)\,\mathrm{d}x=\left[x^2-\frac{x^4}{4}\right]_0^{\sqrt2}=2-1=1$。`
  ], diff: 1
},
{
  id: 'lx-3-3', src: '综合练习', sec: '三、定积分与微分方程计算题', no: '3', type: 'calc', topic: '旋转体体积',
  stem: String.raw`求由抛物线 $y=x^2$，$y=x$ 所围成的图形绕 $x$ 轴旋转一周所成的旋转体的体积.`,
  answer: String.raw`$\dfrac{2\pi}{15}$`,
  analysis: [
    String.raw`联立 $x^2=x$ 得交点 $(0,0)$、$(1,1)$，积分区间 $[0,1]$。`,
    String.raw`在 $[0,1]$ 上 $x\ge x^2$，外半径 $R=x$，内半径 $r=x^2$。`,
    String.raw`$V=\pi\displaystyle\int_0^1\big[x^2-(x^2)^2\big]\mathrm{d}x=\pi\left[\frac{x^3}{3}-\frac{x^5}{5}\right]_0^1=\pi\left(\frac13-\frac15\right)=\frac{2\pi}{15}$。`
  ], diff: 1
},
{
  id: 'lx-3-4', src: '综合练习', sec: '三、定积分与微分方程计算题', no: '4', type: 'calc', topic: '一阶线性微分方程',
  stem: String.raw`求微分方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}+y=e^{-x}$ 的通解.`,
  answer: String.raw`$y=(x+C)e^{-x}$`,
  analysis: [
    String.raw`这是一阶线性非齐次方程 $y'+P(x)y=Q(x)$，其中 $P(x)=1$，$Q(x)=e^{-x}$。`,
    String.raw`积分因子 $\mu(x)=e^{\int P\mathrm{d}x}=e^{x}$，方程两边同乘 $e^x$：$(e^xy)'=1$。`,
    String.raw`积分得 $e^xy=x+C$，故通解 $y=(x+C)e^{-x}$。`,
    String.raw`（常数变易法：齐次方程 $y'+y=0$ 的通解为 $y=Ce^{-x}$；令 $y=C(x)e^{-x}$ 代入原方程，得 $C'(x)=1$，$C(x)=x+C$。）`
  ], diff: 1
},
{
  id: 'lx-3-5', src: '综合练习', sec: '三、定积分与微分方程计算题', no: '5', type: 'calc', topic: '二阶常系数齐次微分方程',
  stem: String.raw`求微分方程 $y''-8y'+16y=0$ 的通解.`,
  answer: String.raw`$y=(C_1+C_2x)e^{4x}$`,
  analysis: [
    String.raw`特征方程为 $r^2-8r+16=0$，即 $(r-4)^2=0$，得二重实根 $r_1=r_2=4$。`,
    String.raw`二重实根情形，通解为 $y=(C_1+C_2x)e^{4x}$。`
  ], diff: 1
},
{
  id: 'lx-4-1', src: '综合练习', sec: '四、多元函数微分计算题', no: '1', type: 'calc', topic: '复合函数链式法则',
  stem: String.raw`设 $z=u^2\ln v$，$u=3x+2y$，$v=\dfrac{y}{x}$，求 $\dfrac{\partial z}{\partial x}$ .`,
  answer: String.raw`$\dfrac{\partial z}{\partial x}=6(3x+2y)\ln\dfrac{y}{x}-\dfrac{(3x+2y)^2}{x}$`,
  analysis: [
    String.raw`由链式法则：$\dfrac{\partial z}{\partial x}=\dfrac{\partial z}{\partial u}\cdot\dfrac{\partial u}{\partial x}+\dfrac{\partial z}{\partial v}\cdot\dfrac{\partial v}{\partial x}$。`,
    String.raw`$\dfrac{\partial z}{\partial u}=2u\ln v$，$\dfrac{\partial u}{\partial x}=3$；$\dfrac{\partial z}{\partial v}=\dfrac{u^2}{v}$，$\dfrac{\partial v}{\partial x}=-\dfrac{y}{x^2}$。`,
    String.raw`代入：$\dfrac{\partial z}{\partial x}=2u\ln v\cdot3+\dfrac{u^2}{v}\cdot\left(-\dfrac{y}{x^2}\right)=6u\ln\dfrac yx-\dfrac{u^2}{x}$（因 $\dfrac1v\cdot\dfrac{y}{x^2}=\dfrac xy\cdot\dfrac{y}{x^2}=\dfrac1x$）。`,
    String.raw`即 $\dfrac{\partial z}{\partial x}=6(3x+2y)\ln\dfrac{y}{x}-\dfrac{(3x+2y)^2}{x}$。`
  ], diff: 2
},
{
  id: 'lx-4-2', src: '综合练习', sec: '四、多元函数微分计算题', no: '2', type: 'calc', topic: '隐函数求导',
  stem: String.raw`设 $yz-\ln z=x+y$ 确定二元函数 $z=f(x,y)$，求 $\dfrac{\partial z}{\partial x}$，$\dfrac{\partial z}{\partial y}$ .`,
  answer: String.raw`$\dfrac{\partial z}{\partial x}=\dfrac{z}{yz-1}$，$\dfrac{\partial z}{\partial y}=\dfrac{z(1-z)}{yz-1}$`,
  analysis: [
    String.raw`方程两边对 $x$ 求偏导（$z$ 视为 $x,y$ 的函数）：$y z_x-\dfrac1z z_x=1$。`,
    String.raw`$z_x\left(y-\dfrac1z\right)=1\Rightarrow z_x=\dfrac{1}{\frac{yz-1}{z}}=\dfrac{z}{yz-1}$。`,
    String.raw`方程两边对 $y$ 求偏导：$z+y z_y-\dfrac1z z_y=1$。`,
    String.raw`$z_y\left(y-\dfrac1z\right)=1-z\Rightarrow z_y=\dfrac{z(1-z)}{yz-1}$。`
  ], diff: 2
},
{
  id: 'lx-4-3', src: '综合练习', sec: '四、多元函数微分计算题', no: '3', type: 'calc', topic: '二元函数极值',
  stem: String.raw`求函数 $f(x,y)=xy-x^2-y^2-2x-2y+4$ 的所有驻点，判断这些驻点是否为极值点，并求极值.`,
  answer: String.raw`唯一驻点 $(-2,-2)$，为极大值点，极大值 $f(-2,-2)=8$`,
  analysis: [
    String.raw`$f_x=y-2x-2$，$f_y=x-2y-2$。`,
    String.raw`令 $f_x=0,\ f_y=0$：$\begin{cases}y-2x-2=0\\ x-2y-2=0\end{cases}$，解得 $x=y=-2$，唯一驻点 $(-2,-2)$。`,
    String.raw`求二阶偏导：$A=f_{xx}=-2$，$B=f_{xy}=1$，$C=f_{yy}=-2$。`,
    String.raw`$AC-B^2=(-2)(-2)-1^2=3>0$，且 $A=-2<0$，故 $(-2,-2)$ 为极大值点。`,
    String.raw`$f(-2,-2)=(-2)(-2)-(-2)^2-(-2)^2-2(-2)-2(-2)+4=4-4-4+4+4+4=8$，极大值为 $8$。`
  ], diff: 2
},
{
  id: 'lx-5-1', src: '综合练习', sec: '五、重积分计算题', no: '1', type: 'calc', topic: '二重积分（直角坐标）',
  stem: String.raw`计算 $\displaystyle\iint_D (x+2y)\,\mathrm{d}\sigma$，其中 $D$ 是由 $x=0$，$y=0$，$x+y=2$ 所围成的区域.`,
  answer: String.raw`$4$`,
  analysis: [
    String.raw`$D$ 为第一象限内的三角形，$0\le x\le2$，$0\le y\le2-x$。`,
    String.raw`$\displaystyle\iint_D(x+2y)\,\mathrm{d}\sigma=\int_0^2\mathrm{d}x\int_0^{2-x}(x+2y)\,\mathrm{d}y$。`,
    String.raw`内层：$\left[xy+y^2\right]_0^{2-x}=x(2-x)+(2-x)^2=2x-x^2+4-4x+x^2=4-2x$。`,
    String.raw`$\displaystyle\int_0^2(4-2x)\,\mathrm{d}x=\left[4x-x^2\right]_0^2=8-4=4$。`
  ], diff: 1
},
{
  id: 'lx-5-2', src: '综合练习', sec: '五、重积分计算题', no: '2', type: 'calc', topic: '二重积分（交换次序）',
  stem: String.raw`计算 $\displaystyle\iint_D \frac{\sin y}{y}\,\mathrm{d}\sigma$，$D$ 由直线 $y=x$，$y=\pi$，$x=0$ 所围成.`,
  answer: String.raw`$2$`,
  analysis: [
    String.raw`$D$：$0\le y\le\pi$，$0\le x\le y$（先对 $x$ 积分，因为 $\frac{\sin y}{y}$ 对 $y$ 积不出来）。`,
    String.raw`$\displaystyle\iint_D\frac{\sin y}{y}\,\mathrm{d}\sigma=\int_0^\pi\mathrm{d}y\int_0^y\frac{\sin y}{y}\,\mathrm{d}x=\int_0^\pi\frac{\sin y}{y}\cdot y\,\mathrm{d}y$。`,
    String.raw`$=\displaystyle\int_0^\pi\sin y\,\mathrm{d}y=\big[-\cos y\big]_0^\pi=1-(-1)=2$。`
  ], diff: 2
},
{
  id: 'lx-5-3', src: '综合练习', sec: '五、重积分计算题', no: '3', type: 'calc', topic: '二重积分（极坐标）',
  stem: String.raw`计算 $\displaystyle\iint_D \frac{1}{1+x^2+y^2}\,\mathrm{d}\sigma$，其中 $D=\{(x,y)\mid 1\le x^2+y^2\le 4\}$.`,
  answer: String.raw`$\pi\ln\dfrac52$`,
  analysis: [
    String.raw`用极坐标：$x=r\cos\theta$，$y=r\sin\theta$，$\mathrm{d}\sigma=r\,\mathrm{d}r\,\mathrm{d}\theta$，$D$：$1\le r\le2$，$0\le\theta\le2\pi$。`,
    String.raw`$\displaystyle\iint_D\frac{\mathrm{d}\sigma}{1+x^2+y^2}=\int_0^{2\pi}\mathrm{d}\theta\int_1^2\frac{r}{1+r^2}\,\mathrm{d}r$。`,
    String.raw`$\displaystyle\int_1^2\frac{r}{1+r^2}\,\mathrm{d}r=\frac12\big[\ln(1+r^2)\big]_1^2=\frac12(\ln5-\ln2)=\frac12\ln\frac52$。`,
    String.raw`原式 $=2\pi\cdot\frac12\ln\frac52=\pi\ln\frac52$。`
  ], diff: 1
}
);
