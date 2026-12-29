/* 2025/2026 学年高等数学B（I）第一学期期末试卷（去年期末试卷，老师发在讨论区置顶） */
window.QB = window.QB || [];
window.QB.push(
{ id:'ex-1-1', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'一、填空题', no:'1', type:'fill', topic:'反正弦函数的定义域',
  stem: String.raw`函数 $y=\arcsin\dfrac{x}{2}$ 的定义域是 ______ .`,
  answer: String.raw`$[-2,\,2]$`,
  accept: ['[-2,2]', '[-2, 2]', '[-2，2]', '-2≤x≤2', '-2<=x<=2', 'x∈[-2,2]'],
  analysis: [
    String.raw`反正弦函数 $\arcsin u$ 的定义域为 $[-1,1]$，故需 $-1\le\dfrac{x}{2}\le 1$。`,
    String.raw`两边同乘 $2$ 得 $-2\le x\le 2$，即定义域为 $[-2,2]$。`
  ], diff: 1 },

{ id:'ex-1-2a', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'一、填空题', no:'2(1)', type:'fill', topic:'指数函数的极限',
  stem: String.raw`$\displaystyle\lim_{x\to-\infty} e^{x}=$ ______ .`,
  answer: String.raw`$0$`,
  accept: ['0'],
  analysis: [
    String.raw`由指数函数 $y=e^{x}$ 的图像：当 $x\to-\infty$ 时 $e^{x}\to 0$。`,
    String.raw`故极限为 $0$。`
  ], diff: 1 },

{ id:'ex-1-2b', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'一、填空题', no:'2(2)', type:'fill', topic:'重要极限',
  stem: String.raw`$\displaystyle\lim_{n\to+\infty}\left(1+\dfrac{1}{2n}\right)^{n}=$ ______ .`,
  answer: String.raw`$\sqrt{e}=e^{\frac12}$`,
  accept: ['sqrt(e)', '√e', 'e^(1/2)', 'e^{1/2}', 'e^0.5', 'e^(0.5)', 'e^1/2'],
  analysis: [
    String.raw`由重要极限 $\displaystyle\lim_{n\to\infty}\left(1+\dfrac{1}{2n}\right)^{2n}=e$。`,
    String.raw`$\displaystyle\left(1+\dfrac{1}{2n}\right)^{n}=\left[\left(1+\dfrac{1}{2n}\right)^{2n}\right]^{\frac12}\to e^{\frac12}=\sqrt{e}$。`
  ], diff: 2 },

{ id:'ex-1-2c', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'一、填空题', no:'2(3)', type:'fill', topic:'反三角函数的导数',
  stem: String.raw`$\left.(\arccos x)'\right|_{x=\frac{\sqrt{2}}{2}}=$ ______ .`,
  answer: String.raw`$-\sqrt{2}$`,
  accept: ['-sqrt(2)', '-√2', '−√2', '-sqrt2', '-sqrt(2)'],
  analysis: [
    String.raw`$(\arccos x)'=-\dfrac{1}{\sqrt{1-x^{2}}}$。`,
    String.raw`代入 $x=\dfrac{\sqrt2}{2}$：$-\dfrac{1}{\sqrt{1-\frac12}}=-\dfrac{1}{\frac{\sqrt2}{2}}=-\sqrt{2}$。`
  ], diff: 1 },

{ id:'ex-1-2d', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'一、填空题', no:'2(4)', type:'fill', topic:'基本积分公式',
  stem: String.raw`$\displaystyle\int \dfrac{\mathrm{d}x}{1+x^{2}}=$ ______ .`,
  answer: String.raw`$\arctan x+C$`,
  accept: ['arctanx+c', 'arctan x + c', 'arctan(x)+c', 'arctan x+c', 'arctanx+c'],
  analysis: [
    String.raw`基本积分公式：$\displaystyle\int\dfrac{\mathrm{d}x}{1+x^{2}}=\arctan x+C$。`
  ], diff: 1 },

{ id:'ex-1-3', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'一、填空题', no:'3', type:'fill', topic:'分段函数在分界点的连续性',
  stem: String.raw`已知函数 $f(x)=\begin{cases}\dfrac{\sin 2x}{x},&x>0\\[2pt] a,&x\le 0\end{cases}$ 在 $x=0$ 处连续，则常数 $a=$ ______ .`,
  answer: String.raw`$2$`,
  accept: ['2'],
  analysis: [
    String.raw`$f(0)=a$；连续性要求 $a=\lim\limits_{x\to 0^{+}}f(x)$。`,
    String.raw`$\displaystyle\lim_{x\to 0^{+}}\frac{\sin 2x}{x}=2$（由 $\sin 2x\sim 2x$）。`,
    String.raw`故 $a=2$。`
  ], diff: 1 },

{ id:'ex-1-4', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'一、填空题', no:'4', type:'fill', topic:'导数的定义',
  stem: String.raw`已知 $f'(0)=5$，$f(0)=0$，则 $\displaystyle\lim_{\Delta x\to 0}\dfrac{f(\Delta x)}{2\Delta x}=$ ______ .`,
  answer: String.raw`$\dfrac{5}{2}$`,
  accept: ['5/2', '2.5', '(5/2)'],
  analysis: [
    String.raw`由 $f(0)=0$，$\displaystyle\lim_{\Delta x\to 0}\frac{f(\Delta x)}{2\Delta x}=\frac12\lim_{\Delta x\to 0}\frac{f(\Delta x)-f(0)}{\Delta x}=\frac12 f'(0)$。`,
    String.raw`$=\dfrac12\times 5=\dfrac52$。`
  ], diff: 1 },

{ id:'ex-1-5', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'一、填空题', no:'5', type:'fill', topic:'切线方程',
  stem: String.raw`$y=\tan x$ 在 $x=\dfrac{\pi}{4}$ 处的切线方程为 ______ .`,
  answer: String.raw`$y=2x+1-\dfrac{\pi}{2}$`,
  accept: ['y=2x+1-pi/2', 'y=2x+1-π/2', 'y=2x-pi/2+1', 'y=2x-π/2+1', 'y=2x+1-pi/2', '2x-y+1-pi/2=0', '2x-y+1-π/2=0', 'y-1=2(x-pi/4)', 'y-1=2(x-π/4)'],
  analysis: [
    String.raw`$y'=\sec^{2}x$，在 $x=\dfrac{\pi}{4}$ 处 $y'=\sec^{2}\dfrac{\pi}{4}=2$。`,
    String.raw`切点纵坐标 $y=\tan\dfrac{\pi}{4}=1$。`,
    String.raw`切线：$y-1=2\left(x-\dfrac{\pi}{4}\right)$，即 $y=2x+1-\dfrac{\pi}{2}$。`
  ], diff: 2 },

{ id:'ex-1-6', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'一、填空题', no:'6', type:'fill', topic:'不定积分与微分的关系',
  stem: String.raw`$\displaystyle\int \mathrm{d}(x\tan x)=$ ______ .`,
  answer: String.raw`$x\tan x+C$`,
  accept: ['xtanx+c', 'x tan x + c', 'xtan(x)+c', 'x tan x+c'],
  analysis: [
    String.raw`由微分与积分的关系 $\displaystyle\int \mathrm{d}u=u+C$，得 $\displaystyle\int \mathrm{d}(x\tan x)=x\tan x+C$。`
  ], diff: 1 },

{ id:'ex-1-7', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'一、填空题', no:'7', type:'fill', topic:'复合函数求导',
  stem: String.raw`设 $y=f(x^{2})$，且 $f'(x)$ 存在，则 $y'=$ ______ .`,
  answer: String.raw`$2x\,f'(x^{2})$`,
  accept: ["2xf'(x^2)", "2x f'(x^2)", "2x*f'(x^2)", "2xf'(x²)", "2x f'(x²)", "2xf'(x2)", "2x·f'(x²)"],
  analysis: [
    String.raw`由复合函数求导法则：$y'=f'(x^{2})\cdot(x^{2})'=2x\,f'(x^{2})$。`
  ], diff: 1 },

{ id:'ex-2-1', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'二、单项选择题', no:'1', type:'choice', topic:'可导、可微、连续的关系',
  stem: String.raw`设 $y=f(x)$ 在 $x_0$ 处可导，则下列结论错误的是（　）`,
  options: [
    String.raw`$y=f(x)$ 在 $x_0$ 处可微`,
    String.raw`$y=f(x)$ 在 $x_0$ 处连续`,
    String.raw`$y=f(x)$ 在 $x_0$ 处有极限`,
    String.raw`$y=f(x)$ 在 $x_0$ 处未必连续`
  ],
  answer: 'D',
  analysis: [
    String.raw`可导 $\Rightarrow$ 连续 $\Rightarrow$ 有极限，且一元函数可导与可微等价。`,
    String.raw`A、B、C 均正确；D 说“未必连续”与“可导必连续”矛盾，错误。故选 D。`
  ], diff: 1 },

{ id:'ex-2-2', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'二、单项选择题', no:'2', type:'choice', topic:'等价无穷小',
  stem: String.raw`当 $x\to 0$ 时，下列函数与 $x$ 不存在等价关系的是（　）`,
  options: [
    String.raw`$\sin x$`,
    String.raw`$\ln(1+x)$`,
    String.raw`$1-\cos x$`,
    String.raw`$\arcsin x$`
  ],
  answer: 'C',
  analysis: [
    String.raw`$x\to 0$ 时：$\sin x\sim x$，$\ln(1+x)\sim x$，$\arcsin x\sim x$。`,
    String.raw`而 $1-\cos x\sim\dfrac{x^{2}}{2}$，与 $x$ 不等价。故选 C。`
  ], diff: 1 },

{ id:'ex-2-3', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'二、单项选择题', no:'3', type:'choice', topic:'微分中值定理的条件',
  stem: String.raw`设 $y=f(x)$ 在 $[a,b]$ 连续，在 $(a,b)$ 可导，则 $y=f(x)$ 在 $[a,b]$ 必满足（　）`,
  options: [
    String.raw`罗尔定理`,
    String.raw`拉格朗日中值定理`,
    String.raw`柯西中值定理`,
    String.raw`零点定理`
  ],
  answer: 'B',
  analysis: [
    String.raw`拉格朗日中值定理的条件正是：闭区间连续、开区间可导，结论 $f(b)-f(a)=f'(\xi)(b-a)$。`,
    String.raw`罗尔定理还需 $f(a)=f(b)$；柯西定理需两个函数；零点定理只需连续且端点异号。故选 B。`
  ], diff: 1 },

{ id:'ex-2-4', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'二、单项选择题', no:'4', type:'choice', topic:'闭区间上的最值',
  stem: String.raw`函数 $y=\dfrac{x}{x^{3}+16}$ 在 $[0,4]$ 上的最大值为（　）`,
  options: [
    String.raw`$0$`,
    String.raw`$\dfrac{1}{20}$`,
    String.raw`$\dfrac{1}{12}$`,
    String.raw`$\dfrac{1}{6}$`
  ],
  answer: 'C',
  analysis: [
    String.raw`$y'=\dfrac{(x^{3}+16)-x\cdot 3x^{2}}{(x^{3}+16)^{2}}=\dfrac{16-2x^{3}}{(x^{3}+16)^{2}}$，令 $y'=0$ 得 $x=2$。`,
    String.raw`比较：$y(0)=0$，$y(2)=\dfrac{2}{24}=\dfrac{1}{12}$，$y(4)=\dfrac{4}{80}=\dfrac{1}{20}$。`,
    String.raw`最大值为 $\dfrac{1}{12}$，故选 C。`
  ], diff: 2 },

{ id:'ex-2-5', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'二、单项选择题', no:'5', type:'choice', topic:'原函数与不定积分',
  stem: String.raw`若 $\ln(1+x^{2})$ 是函数 $f(x)$ 的一个原函数，则 $\displaystyle\int f'(x)\,\mathrm{d}x=$（　）`,
  options: [
    String.raw`$\ln(1+x^{2})+C$`,
    String.raw`$\dfrac{2x}{1+x^{2}}+C$`,
    String.raw`$\arctan x+C$`,
    String.raw`$\dfrac{1}{1+x^{2}}+C$`
  ],
  answer: 'B',
  analysis: [
    String.raw`由题意 $f(x)=\left[\ln(1+x^{2})\right]'=\dfrac{2x}{1+x^{2}}$。`,
    String.raw`$\displaystyle\int f'(x)\,\mathrm{d}x=f(x)+C=\dfrac{2x}{1+x^{2}}+C$。故选 B。`
  ], diff: 2 },

{ id:'ex-3-1', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'三、计算下列极限', no:'1', type:'calc', topic:'洛必达法则',
  stem: String.raw`计算 $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}$ .`,
  answer: String.raw`$0$`,
  analysis: [
    String.raw`这是 $\dfrac{\infty}{\infty}$ 型未定式，用洛必达法则：`,
    String.raw`$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=\lim_{x\to+\infty}\frac{1/x}{1}=\lim_{x\to+\infty}\frac1x=0$。`
  ], diff: 1 },

{ id:'ex-3-2', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'三、计算下列极限', no:'2', type:'calc', topic:'等价无穷小替换',
  stem: String.raw`计算 $\displaystyle\lim_{x\to 0}\frac{x(e^{2x}-1)}{\tan^{2}x}$ .`,
  answer: String.raw`$2$`,
  analysis: [
    String.raw`$x\to 0$ 时，$e^{2x}-1\sim 2x$，$\tan x\sim x$，故 $\tan^{2}x\sim x^{2}$。`,
    String.raw`$\displaystyle\lim_{x\to 0}\frac{x(e^{2x}-1)}{\tan^{2}x}=\lim_{x\to 0}\frac{x\cdot 2x}{x^{2}}=2$。`
  ], diff: 1 },

{ id:'ex-3-3', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'三、计算下列极限', no:'3', type:'calc', topic:'洛必达法则与等价无穷小',
  stem: String.raw`计算 $\displaystyle\lim_{x\to 0}\frac{x-\sin x}{x^{3}}$ .`,
  answer: String.raw`$\dfrac{1}{6}$`,
  analysis: [
    String.raw`这是 $\dfrac00$ 型，用洛必达法则：`,
    String.raw`$\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^{3}}=\lim_{x\to0}\frac{1-\cos x}{3x^{2}}$。`,
    String.raw`由 $1-\cos x\sim\dfrac{x^{2}}{2}$，原式 $=\displaystyle\lim_{x\to0}\frac{x^{2}/2}{3x^{2}}=\frac16$。`
  ], diff: 2 },

{ id:'ex-4-1', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'四、计算下列导数或微分', no:'1', type:'calc', topic:'乘积与复合函数求导',
  stem: String.raw`设函数 $y=x\sqrt{1+x^{2}}$，求 $\mathrm{d}y$ .`,
  answer: String.raw`$\mathrm{d}y=\dfrac{1+2x^{2}}{\sqrt{1+x^{2}}}\,\mathrm{d}x$`,
  analysis: [
    String.raw`$y'=\sqrt{1+x^{2}}+x\cdot\dfrac{2x}{2\sqrt{1+x^{2}}}=\sqrt{1+x^{2}}+\dfrac{x^{2}}{\sqrt{1+x^{2}}}$。`,
    String.raw`$=\dfrac{1+x^{2}+x^{2}}{\sqrt{1+x^{2}}}=\dfrac{1+2x^{2}}{\sqrt{1+x^{2}}}$。`,
    String.raw`故 $\mathrm{d}y=\dfrac{1+2x^{2}}{\sqrt{1+x^{2}}}\,\mathrm{d}x$。`
  ], diff: 2 },

{ id:'ex-4-2', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'四、计算下列导数或微分', no:'2', type:'calc', topic:'隐函数求导',
  stem: String.raw`设函数 $y=y(x)$ 由方程 $xy-e^{x}+e^{y}=1$ 所确定，求 $y'$ .`,
  answer: String.raw`$y'=\dfrac{e^{x}-y}{x+e^{y}}$`,
  analysis: [
    String.raw`两边对 $x$ 求导（$y$ 是 $x$ 的函数）：$y+xy'-e^{x}+e^{y}y'=0$。`,
    String.raw`整理：$(x+e^{y})y'=e^{x}-y$。`,
    String.raw`故 $y'=\dfrac{e^{x}-y}{x+e^{y}}$。`
  ], diff: 2 },

{ id:'ex-4-3', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'四、计算下列导数或微分', no:'3', type:'calc', topic:'高阶导数',
  stem: String.raw`设函数 $y=\ln x$，求 $y^{(n)}$ .`,
  answer: String.raw`$y^{(n)}=(-1)^{n-1}\dfrac{(n-1)!}{x^{n}}$`,
  analysis: [
    String.raw`$y'=\dfrac1x$，$y''=-\dfrac1{x^{2}}$，$y'''=\dfrac{2}{x^{3}}$，$y^{(4)}=-\dfrac{6}{x^{4}}$。`,
    String.raw`归纳得 $y^{(n)}=(-1)^{n-1}\dfrac{(n-1)!}{x^{n}}$。`
  ], diff: 2 },

{ id:'ex-5-1', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'五、计算下列积分', no:'1', type:'calc', topic:'基本积分公式',
  stem: String.raw`计算 $\displaystyle\int\left(\frac{1}{x}-\frac{1}{x^{2}}+e^{x}\right)\mathrm{d}x$ .`,
  answer: String.raw`$\ln|x|+\dfrac{1}{x}+e^{x}+C$`,
  analysis: [
    String.raw`逐项积分：$\displaystyle\int\frac{1}{x}\,\mathrm{d}x=\ln|x|$，$\displaystyle\int-\frac{1}{x^{2}}\,\mathrm{d}x=\frac1x$，$\displaystyle\int e^{x}\,\mathrm{d}x=e^{x}$。`,
    String.raw`故原式 $=\ln|x|+\dfrac1x+e^{x}+C$。`
  ], diff: 1 },

{ id:'ex-5-2', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'五、计算下列积分', no:'2', type:'calc', topic:'第一类换元积分',
  stem: String.raw`计算 $\displaystyle\int\cos(3x+2)\,\mathrm{d}x$ .`,
  answer: String.raw`$\dfrac{1}{3}\sin(3x+2)+C$`,
  analysis: [
    String.raw`凑微分：$\mathrm{d}x=\dfrac13\,\mathrm{d}(3x+2)$。`,
    String.raw`原式 $=\dfrac13\displaystyle\int\cos(3x+2)\,\mathrm{d}(3x+2)=\dfrac13\sin(3x+2)+C$。`
  ], diff: 1 },

{ id:'ex-5-3', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'五、计算下列积分', no:'3', type:'calc', topic:'根式换元',
  stem: String.raw`计算 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x+1}+2}$ .`,
  answer: String.raw`$2\sqrt{x+1}-4\ln\left(\sqrt{x+1}+2\right)+C$`,
  analysis: [
    String.raw`令 $u=\sqrt{x+1}$，则 $x=u^{2}-1$，$\mathrm{d}x=2u\,\mathrm{d}u$。`,
    String.raw`原式 $=\displaystyle\int\frac{2u}{u+2}\,\mathrm{d}u=2\int\left(1-\frac{2}{u+2}\right)\mathrm{d}u$。`,
    String.raw`$=2u-4\ln|u+2|+C=2\sqrt{x+1}-4\ln\left(\sqrt{x+1}+2\right)+C$。`
  ], diff: 2 },

{ id:'ex-5-4', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'五、计算下列积分', no:'4', type:'calc', topic:'分部积分',
  stem: String.raw`计算 $\displaystyle\int x e^{-x}\,\mathrm{d}x$ .`,
  answer: String.raw`$-(x+1)e^{-x}+C$`,
  analysis: [
    String.raw`分部积分：$\displaystyle\int xe^{-x}\,\mathrm{d}x=-\int x\,\mathrm{d}(e^{-x})$。`,
    String.raw`$=-xe^{-x}+\displaystyle\int e^{-x}\,\mathrm{d}x=-xe^{-x}-e^{-x}+C$。`,
    String.raw`$=-(x+1)e^{-x}+C$。`
  ], diff: 1 },

{ id:'ex-6', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'六、综合题', no:'六', type:'calc', topic:'函数的单调性、极值、凹凸性与拐点',
  stem: String.raw`设函数 $f(x)=x^{3}-3x^{2}-9x+5$，`+"\n"+String.raw`(1) 分析函数的单调性；(2) 求极值；(3) 分析函数曲线的凹凸性；(4) 若有拐点，求拐点.`,
  answer: String.raw`(1) 增区间 $(-\infty,-1)$、$(3,+\infty)$，减区间 $(-1,3)$；`+"\n"+String.raw`(2) 极大值 $f(-1)=10$，极小值 $f(3)=-22$；`+"\n"+String.raw`(3) 凹区间 $(1,+\infty)$，凸区间 $(-\infty,1)$；`+"\n"+String.raw`(4) 拐点 $(1,-6)$。`,
  analysis: [
    String.raw`$f'(x)=3x^{2}-6x-9=3(x-3)(x+1)$，$f''(x)=6x-6=6(x-1)$。`,
    String.raw`(1) 令 $f'(x)>0$ 得 $x<-1$ 或 $x>3$；令 $f'(x)<0$ 得 $-1<x<3$。故单调增区间为 $(-\infty,-1)$、$(3,+\infty)$，单调减区间为 $(-1,3)$。`,
    String.raw`(2) $x=-1$ 处导数由正变负，取极大值 $f(-1)=-1-3+9+5=10$；$x=3$ 处由负变正，取极小值 $f(3)=27-27-27+5=-22$。`,
    String.raw`(3) 令 $f''(x)>0$ 得 $x>1$，曲线凹；令 $f''(x)<0$ 得 $x<1$，曲线凸。凹区间 $(1,+\infty)$，凸区间 $(-\infty,1)$。`,
    String.raw`(4) $x=1$ 两侧凹凸性改变，为拐点，$f(1)=1-3-9+5=-6$，拐点 $(1,-6)$。`
  ], diff: 2 },

{ id:'ex-7', src:'去年期末试卷', chapter:'去年期末试卷（2025-2026）', sec:'七、证明题', no:'七', type:'proof', topic:'利用导数证明不等式',
  stem: String.raw`证明：当 $x>0$ 时，不等式 $x>\sin x$ 成立.`,
  answer: String.raw`证明见解析。`,
  analysis: [
    String.raw`令 $g(x)=x-\sin x$，则 $g'(x)=1-\cos x\ge 0$。`,
    String.raw`故 $g(x)$ 在 $[0,+\infty)$ 上单调递增。`,
    String.raw`又 $g(0)=0-\sin 0=0$，所以当 $x>0$ 时 $g(x)>g(0)=0$，即 $x>\sin x$。`
  ], diff: 1 }
);
