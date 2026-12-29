/* 期末复习提纲 · 第六章 微分方程 */
window.QB = window.QB || [];
window.QB.push(
{ id:'o6-1', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'1', type:'choice', topic:'微分方程的阶',
  stem: String.raw`以下哪个方程是二阶微分方程（　）`,
  options:[String.raw`$y'+xy=\sin x$`, String.raw`$(y')^2+x-1=0$`, String.raw`$y^2+y'=x$`, String.raw`$y''-y'=x$`],
  answer:'D',
  analysis:[
    String.raw`阶数看方程中出现的最高阶导数。A、B、C 中最高只出现一阶导数 $y'$，都是一阶微分方程（B 的 $(y')^2$ 只是次数高，不是阶数高）。`,
    String.raw`D 中出现 $y''$，最高阶为二阶，是二阶微分方程。选 D。`
  ], diff:1 },

{ id:'o6-2', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'2', type:'choice', topic:'微分方程的阶',
  stem: String.raw`下列各方程中，哪个是二阶微分方程（　）`,
  options:[String.raw`$y'+xy=\tan x$`, String.raw`$y^2+y=\sin x$`, String.raw`$(y')^2-y=2$`, String.raw`$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}-2\dfrac{\mathrm{d}y}{\mathrm{d}x}=e^x$`],
  answer:'D',
  analysis:[
    String.raw`A 是一阶线性方程；B 中不含任何导数，不是微分方程（是代数方程）；C 只含 $y'$，是一阶微分方程。`,
    String.raw`D 含 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$，最高阶为二阶。选 D。`
  ], diff:1 },

{ id:'o6-3', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'3', type:'choice', topic:'微分方程的通解',
  stem: String.raw`下列哪个函数是微分方程 $y''=y'$ 的通解（　）`,
  options:[String.raw`$y=e^x$`, String.raw`$y=Ce^x$`, String.raw`$y=C_1e^x+C_2$`, String.raw`$y=C_1e^x+1$`],
  answer:'C',
  analysis:[
    String.raw`$y''=y'$ 即 $y''-y'=0$，特征方程 $r^2-r=0$，$r_1=0$，$r_2=1$。`,
    String.raw`两个不相等的实根，通解 $y=C_1e^{0\cdot x}+C_2e^{x}=C_1+C_2e^x$。`,
    String.raw`通解中应含两个独立任意常数；A、B、D 都只含一个任意常数（或没有），只是特解或解族的一部分，选 C。`
  ], diff:1 },

{ id:'o6-4', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'4', type:'fill', topic:'二阶常系数齐次线性微分方程',
  stem: String.raw`方程 $y''-7y'+12y=0$ 的通解为 $y=$ ______ .`,
  answer: String.raw`$C_1e^{3x}+C_2e^{4x}$`,
  accept:['c1e^3x+c2e^4x','c1e^{3x}+c2e^{4x}','c1*e^(3x)+c2*e^(4x)','c1e3x+c2e4x','c1e^3x+c2e^4x'],
  analysis:[
    String.raw`写出特征方程：$r^2-7r+12=0$。`,
    String.raw`因式分解 $(r-3)(r-4)=0$，得 $r_1=3$，$r_2=4$（两个不相等的实根）。`,
    String.raw`通解为 $y=C_1e^{3x}+C_2e^{4x}$。`
  ], diff:1 },

{ id:'o6-5a', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'5(1)', type:'fill', topic:'可分离变量微分方程',
  stem: String.raw`微分方程 $y'=2x$ 的通解为 ______ .`,
  answer: String.raw`$y=x^2+C$`,
  accept:['y=x^2+c','x^2+c','x^2+C'],
  analysis:[
    String.raw`$y'=2x$ 两边对 $x$ 积分：$y=\displaystyle\int2x\,\mathrm{d}x=x^2+C$。`,
    String.raw`故通解 $y=x^2+C$。`
  ], diff:1 },

{ id:'o6-5b', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'5(2)', type:'fill', topic:'可分离变量微分方程',
  stem: String.raw`微分方程 $y'=2x$ 满足初始条件 $y|_{x=0}=1$ 的特解为 ______ .`,
  answer: String.raw`$y=x^2+1$`,
  accept:['y=x^2+1','x^2+1'],
  analysis:[
    String.raw`通解 $y=x^2+C$ 中令 $x=0,\ y=1$：$1=0+C$，得 $C=1$。`,
    String.raw`故特解 $y=x^2+1$。`
  ], diff:1 },

{ id:'o6-6a', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'6(1)', type:'calc', topic:'可分离变量微分方程',
  stem: String.raw`求微分方程 $y'=y\sin x$ 的通解.`,
  answer: String.raw`$y=Ce^{-\cos x}$`,
  analysis:[
    String.raw`分离变量：$\dfrac{\mathrm{d}y}{y}=\sin x\,\mathrm{d}x$（$y\ne0$）。`,
    String.raw`两边积分：$\ln|y|=-\cos x+C_1$，故 $y=Ce^{-\cos x}$。`,
    String.raw`另外 $y=0$ 也是方程的解，对应 $C=0$，包含在通解中。`
  ], diff:1 },

{ id:'o6-6b', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'6(2)', type:'calc', topic:'一阶线性微分方程',
  stem: String.raw`求微分方程 $y'-2xy=e^{x^2}\cos x$ 的通解.`,
  answer: String.raw`$y=e^{x^2}(\sin x+C)$`,
  analysis:[
    String.raw`这是一阶线性非齐次方程，$P(x)=-2x$，$Q(x)=e^{x^2}\cos x$。`,
    String.raw`积分因子 $\mu(x)=e^{\int P\mathrm{d}x}=e^{-x^2}$，两边同乘：$e^{-x^2}y'-2xe^{-x^2}y=\cos x$，即 $(e^{-x^2}y)'=\cos x$。`,
    String.raw`积分得 $e^{-x^2}y=\sin x+C$，故通解 $y=e^{x^2}(\sin x+C)$。`
  ], diff:2 },

{ id:'o6-6c', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'6(3)', type:'calc', topic:'二阶常系数齐次线性微分方程',
  stem: String.raw`求微分方程 $y''-2y'+y=0$ 满足初始条件 $y(0)=1$，$y'(0)=3$ 的特解.`,
  answer: String.raw`$y=(1+2x)e^x$`,
  analysis:[
    String.raw`特征方程 $r^2-2r+1=0$，即 $(r-1)^2=0$，二重实根 $r=1$。`,
    String.raw`通解 $y=(C_1+C_2x)e^x$。`,
    String.raw`由 $y(0)=1$ 得 $C_1=1$；又 $y'=(C_1+C_2x)e^x+C_2e^x$，$y'(0)=C_1+C_2=3$，得 $C_2=2$。`,
    String.raw`故特解 $y=(1+2x)e^x$。`
  ], diff:2 },

{ id:'o6-7', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'7', type:'calc', topic:'一阶线性微分方程',
  stem: String.raw`求微分方程 $y'+2xy=4x$ 的通解.`,
  answer: String.raw`$y=2+Ce^{-x^2}$`,
  analysis:[
    String.raw`一阶线性方程，$P(x)=2x$，$Q(x)=4x$，积分因子 $\mu(x)=e^{\int2x\mathrm{d}x}=e^{x^2}$。`,
    String.raw`两边同乘 $e^{x^2}$：$(e^{x^2}y)'=4xe^{x^2}$。`,
    String.raw`积分得 $e^{x^2}y=2e^{x^2}+C$，故 $y=2+Ce^{-x^2}$。`
  ], diff:1 },

{ id:'o6-8', src:'期末复习提纲', ch:6, chapter:'第六章 微分方程', no:'8', type:'calc', topic:'二阶常系数齐次线性微分方程',
  stem: String.raw`求微分方程 $y''-10y'+25y=0$ 的通解.`,
  answer: String.raw`$y=(C_1+C_2x)e^{5x}$`,
  analysis:[
    String.raw`特征方程 $r^2-10r+25=0$，即 $(r-5)^2=0$，二重实根 $r=5$。`,
    String.raw`二重实根情形通解为 $y=(C_1+C_2x)e^{5x}$。`
  ], diff:1 }
);
