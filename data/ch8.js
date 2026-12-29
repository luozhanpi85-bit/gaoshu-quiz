/* 期末复习提纲 · 第八章 多元函数微分法及其应用 */
window.QB = window.QB || [];
window.QB.push(
{ id:'o8-1', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'1', type:'choice', topic:'二元函数极值点与驻点',
  stem: String.raw`点 $(0,0)$ 是函数 $f(x,y)=xy$ 的（　）.`,
  options:[String.raw`驻点`, String.raw`极大值点`, String.raw`极小值点`, String.raw`不可导点`],
  answer:'A',
  analysis:[
    String.raw`$f_x=y$，$f_y=x$，在 $(0,0)$ 处 $f_x(0,0)=f_y(0,0)=0$，所以 $(0,0)$ 是驻点。`,
    String.raw`但 $f(x,y)=xy$ 在 $(0,0)$ 的任意邻域内取到正值（如 $x=y=t$ 时 $t^2>0$）和负值（如 $x=-y=t$ 时 $-t^2<0$），而 $f(0,0)=0$，故不是极值点。`,
    String.raw`$f$ 是多项式，处处可导。选 A。`
  ], diff:1 },

{ id:'o8-2', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'2', type:'choice', topic:'连续、可微、偏导数关系',
  stem: String.raw`对函数 $z=f(x,y)$，下面结论正确的是（　）`,
  options:[
    String.raw`$(x_0,y_0)$ 处可微 $\Rightarrow$ $(x_0,y_0)$ 处偏导数存在`,
    String.raw`$(x_0,y_0)$ 处可微 $\Leftrightarrow$ $(x_0,y_0)$ 处偏导数存在`,
    String.raw`$(x_0,y_0)$ 处偏导数存在 $\Rightarrow$ $(x_0,y_0)$ 处连续`,
    String.raw`$f_x(x_0,y_0)=f_y(x_0,y_0)=0\Rightarrow(x_0,y_0)$ 是极值点`
  ],
  answer:'A',
  analysis:[
    String.raw`可微 $\Rightarrow$ 偏导数存在（必要条件），A 正确。`,
    String.raw`B 错：偏导数存在不一定可微（如 $f(x,y)=\dfrac{xy}{x^2+y^2}$ 在原点）。`,
    String.raw`C 错：偏导数存在不一定连续（同上例）。`,
    String.raw`D 错：驻点不一定是极值点（如 $f(x,y)=xy$ 在 $(0,0)$）。选 A。`
  ], diff:2 },

{ id:'o8-3', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'3', type:'fill', topic:'偏导数与全微分',
  stem: String.raw`设 $z=x^3y^2$，则 $\dfrac{\partial z}{\partial x}=$ ______，$\dfrac{\partial z}{\partial y}=$ ______，$\dfrac{\partial^2 z}{\partial x^2}=$ ______，$\dfrac{\partial^2 z}{\partial x\partial y}=$ ______，$\dfrac{\partial^2 z}{\partial y^2}=$ ______，$\mathrm{d}z=$ ______ .`,
  answer: String.raw`$3x^2y^2$；$2x^3y$；$6xy^2$；$6x^2y$；$2x^3$；$\mathrm{d}z=3x^2y^2\mathrm{d}x+2x^3y\,\mathrm{d}y$`,
  accept:['3x^2y^2;2x^3y;6xy^2;6x^2y;2x^3;dz=3x^2y^2dx+2x^3ydy'],
  analysis:[
    String.raw`对 $x$ 求偏导时把 $y$ 看作常数：$z_x=3x^2y^2$；对 $y$ 求偏导时把 $x$ 看作常数：$z_y=2x^3y$。`,
    String.raw`$z_{xx}=6xy^2$，$z_{xy}=6x^2y$，$z_{yy}=2x^3$。`,
    String.raw`全微分 $\mathrm{d}z=z_x\,\mathrm{d}x+z_y\,\mathrm{d}y=3x^2y^2\,\mathrm{d}x+2x^3y\,\mathrm{d}y$。`
  ], diff:1 },

{ id:'o8-4', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'4', type:'fill', topic:'偏导数',
  stem: String.raw`设 $z=e^{x^2+y^2}$，则 $\dfrac{\partial z}{\partial x}=$ ______ .`,
  answer: String.raw`$2xe^{x^2+y^2}$`,
  accept:['2xe^(x^2+y^2)','2x e^{x^2+y^2}','2xe^{x²+y²}'],
  analysis:[
    String.raw`把 $y$ 看作常数，对 $x$ 求导：$z_x=e^{x^2+y^2}\cdot(x^2+y^2)_x=e^{x^2+y^2}\cdot2x$。`,
    String.raw`即 $z_x=2xe^{x^2+y^2}$。`
  ], diff:1 },

{ id:'o8-5', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'5', type:'fill', topic:'复合函数链式法则',
  stem: String.raw`设 $z=e^u\sin v$，而 $u=\dfrac{x}{y}$，$v=x^2+y^2$，则 $\dfrac{\partial z}{\partial x}=$ ______ .`,
  answer: String.raw`$e^{x/y}\left[\dfrac1y\sin(x^2+y^2)+2x\cos(x^2+y^2)\right]$`,
  accept:['e^(x/y)[sin(x^2+y^2)/y+2xcos(x^2+y^2)]'],
  analysis:[
    String.raw`链式法则：$\dfrac{\partial z}{\partial x}=\dfrac{\partial z}{\partial u}\dfrac{\partial u}{\partial x}+\dfrac{\partial z}{\partial v}\dfrac{\partial v}{\partial x}$。`,
    String.raw`$\dfrac{\partial z}{\partial u}=e^u\sin v$，$\dfrac{\partial u}{\partial x}=\dfrac1y$；$\dfrac{\partial z}{\partial v}=e^u\cos v$，$\dfrac{\partial v}{\partial x}=2x$。`,
    String.raw`代入 $u=\dfrac xy$，$v=x^2+y^2$：$z_x=e^{x/y}\left[\dfrac1y\sin(x^2+y^2)+2x\cos(x^2+y^2)\right]$。`
  ], diff:2 },

{ id:'o8-6', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'6', type:'fill', topic:'隐函数求导',
  stem: String.raw`设 $x\sin y+z+e^z=0$ 确定函数 $z=z(x,y)$，则 $\dfrac{\partial z}{\partial x}=$ ______ .`,
  answer: String.raw`$-\dfrac{\sin y}{1+e^z}$`,
  accept:['-siny/(1+e^z)','-sin(y)/(1+e^z)','-sin y/(1+e^z)'],
  analysis:[
    String.raw`令 $F(x,y,z)=x\sin y+z+e^z$，则 $F_x=\sin y$，$F_z=1+e^z$。`,
    String.raw`由隐函数求导公式：$\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}=-\dfrac{\sin y}{1+e^z}$。`
  ], diff:1 },

{ id:'o8-7', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'7', type:'fill', topic:'隐函数求导',
  stem: String.raw`设方程 $e^{2z}+z-xy=0$，则 $\dfrac{\partial z}{\partial x}=$ ______ .`,
  answer: String.raw`$\dfrac{y}{2e^{2z}+1}$`,
  accept:['y/(2e^(2z)+1)','y/(1+2e^(2z))','y/(2e^{2z}+1)'],
  analysis:[
    String.raw`令 $F(x,y,z)=e^{2z}+z-xy$，则 $F_x=-y$，$F_z=2e^{2z}+1$。`,
    String.raw`$\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}=-\dfrac{-y}{2e^{2z}+1}=\dfrac{y}{2e^{2z}+1}$。`
  ], diff:1 },

{ id:'o8-8', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'8', type:'fill', topic:'驻点与极值判定',
  stem: String.raw`$f(x,y)=x^2-xy+y^2-6x$ 的驻点为 ______，这个驻点是极 ______ 值点（填大或小）.`,
  answer: String.raw`$(4,2)$；小`,
  accept:['(4,2);小','(4,2) 小','(4,2),小','(4,2)；小'],
  analysis:[
    String.raw`$f_x=2x-y-6$，$f_y=-x+2y$。`,
    String.raw`令其为零：$\begin{cases}2x-y-6=0\\-x+2y=0\end{cases}$，由第二式 $x=2y$ 代入第一式：$4y-y-6=0\Rightarrow y=2$，$x=4$。驻点 $(4,2)$。`,
    String.raw`$A=f_{xx}=2$，$B=f_{xy}=-1$，$C=f_{yy}=2$。`,
    String.raw`$AC-B^2=2\times2-(-1)^2=3>0$，且 $A=2>0$，故为极小值点，填“小”。`
  ], diff:2 },

{ id:'o8-9', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'9', type:'fill', topic:'驻点与极值判定',
  stem: String.raw`$f(x,y)=x^2+y^2-2x$ 的驻点为 ______，这个驻点为极 ______ 值点（填大或小）.`,
  answer: String.raw`$(1,0)$；小`,
  accept:['(1,0);小','(1,0) 小','(1,0),小','(1,0)；小'],
  analysis:[
    String.raw`$f_x=2x-2$，$f_y=2y$，令其为零得 $x=1$，$y=0$，驻点 $(1,0)$。`,
    String.raw`$A=2$，$B=0$，$C=2$，$AC-B^2=4>0$ 且 $A>0$，为极小值点，填“小”。`,
    String.raw`（配方：$f=(x-1)^2+y^2-1\ge-1$，最小值在 $(1,0)$ 取到。）`
  ], diff:1 },

{ id:'o8-10', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'10', type:'calc', topic:'隐函数求导',
  stem: String.raw`设 $x^2+2y^2+3z^2-e^z=0$，求 $\dfrac{\partial z}{\partial x}$，$\dfrac{\partial z}{\partial y}$ .`,
  answer: String.raw`$\dfrac{\partial z}{\partial x}=\dfrac{2x}{e^z-6z}$，$\dfrac{\partial z}{\partial y}=\dfrac{4y}{e^z-6z}$`,
  analysis:[
    String.raw`令 $F(x,y,z)=x^2+2y^2+3z^2-e^z$，则 $F_x=2x$，$F_y=4y$，$F_z=6z-e^z$。`,
    String.raw`$\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}=-\dfrac{2x}{6z-e^z}=\dfrac{2x}{e^z-6z}$。`,
    String.raw`$\dfrac{\partial z}{\partial y}=-\dfrac{F_y}{F_z}=-\dfrac{4y}{6z-e^z}=\dfrac{4y}{e^z-6z}$。`
  ], diff:2 },

{ id:'o8-11', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'11', type:'calc', topic:'偏导数与全微分',
  stem: String.raw`设 $z=x^2\sin y$，求偏导数 $\dfrac{\partial z}{\partial x}$，$\dfrac{\partial z}{\partial y}$，$\dfrac{\partial^2 z}{\partial x\partial y}$ 及全微分 $\mathrm{d}z$.`,
  answer: String.raw`$z_x=2x\sin y$，$z_y=x^2\cos y$，$z_{xy}=2x\cos y$，$\mathrm{d}z=2x\sin y\,\mathrm{d}x+x^2\cos y\,\mathrm{d}y$`,
  analysis:[
    String.raw`$z_x=2x\sin y$（把 $y$ 当常数），$z_y=x^2\cos y$（把 $x$ 当常数）。`,
    String.raw`$z_{xy}=(2x\sin y)_y=2x\cos y$。`,
    String.raw`全微分 $\mathrm{d}z=z_x\mathrm{d}x+z_y\mathrm{d}y=2x\sin y\,\mathrm{d}x+x^2\cos y\,\mathrm{d}y$。`
  ], diff:1 },

{ id:'o8-12', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'12', type:'calc', topic:'复合函数链式法则',
  stem: String.raw`设 $z=u^2v-uv^2$，$u=x\cos y$，$v=x\sin y$，求 $\dfrac{\partial z}{\partial x}$，$\dfrac{\partial z}{\partial y}$ .`,
  answer: String.raw`$z_x=3x^2\sin y\cos y(\cos y-\sin y)$，$z_y=x^3(\sin y+\cos y)(1-3\sin y\cos y)$`,
  analysis:[
    String.raw`先化简：$z=u^2v-uv^2=uv(u-v)=x^2\sin y\cos y\cdot x(\cos y-\sin y)=x^3\sin y\cos y(\cos y-\sin y)$。`,
    String.raw`对 $x$ 求偏导（$y$ 视为常数）：$z_x=3x^2\sin y\cos y(\cos y-\sin y)$。`,
    String.raw`对 $y$ 求偏导（乘积法则）：$z_y=x^3\left[(\cos^2y-\sin^2y)(\cos y-\sin y)-\sin y\cos y(\sin y+\cos y)\right]$。`,
    String.raw`化简：$(\cos^2y-\sin^2y)(\cos y-\sin y)=(1-2\sin y\cos y)(\sin y+\cos y)$，`,
    String.raw`故 $z_y=x^3(\sin y+\cos y)(1-3\sin y\cos y)$。`
  ], diff:2 },

{ id:'o8-13', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'13', type:'calc', topic:'隐函数求导',
  stem: String.raw`设 $z=f(x,y)$ 是由方程 $x^2+y^2+z^2-4xyz=0$ 确定的隐函数，求 $\dfrac{\partial z}{\partial x}$，$\dfrac{\partial z}{\partial y}$ .`,
  answer: String.raw`$\dfrac{\partial z}{\partial x}=\dfrac{2yz-x}{z-2xy}$，$\dfrac{\partial z}{\partial y}=\dfrac{2xz-y}{z-2xy}$`,
  analysis:[
    String.raw`令 $F=x^2+y^2+z^2-4xyz$，则 $F_x=2x-4yz$，$F_y=2y-4xz$，$F_z=2z-4xy$。`,
    String.raw`$\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}=-\dfrac{2x-4yz}{2z-4xy}=\dfrac{2yz-x}{z-2xy}$。`,
    String.raw`$\dfrac{\partial z}{\partial y}=-\dfrac{F_y}{F_z}=-\dfrac{2y-4xz}{2z-4xy}=\dfrac{2xz-y}{z-2xy}$。`
  ], diff:2 },

{ id:'o8-14', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'14', type:'calc', topic:'二元函数极值',
  stem: String.raw`求函数 $f(x,y)=x^3-y^2+3x^2+2y-9x$ 的极值.`,
  answer: String.raw`极大值 $f(-3,1)=28$；$(1,1)$ 不是极值点`,
  analysis:[
    String.raw`$f_x=3x^2+6x-9=3(x+3)(x-1)$，$f_y=-2y+2$。`,
    String.raw`令 $f_x=f_y=0$：$y=1$，$x=-3$ 或 $x=1$，得驻点 $(-3,1)$、$(1,1)$。`,
    String.raw`$A=f_{xx}=6x+6$，$B=f_{xy}=0$，$C=f_{yy}=-2$。`,
    String.raw`在 $(-3,1)$：$A=-12$，$AC-B^2=24>0$，$A<0$，为极大值点，极大值 $f(-3,1)=-27-1+27+2+27=28$。`,
    String.raw`在 $(1,1)$：$A=12$，$AC-B^2=-24<0$，不是极值点（鞍点）。`
  ], diff:2 },

{ id:'o8-15', src:'期末复习提纲', ch:8, chapter:'第八章 多元函数微分法及其应用', no:'15', type:'calc', topic:'二元函数极值',
  stem: String.raw`求 $f(x,y)=\dfrac{x^3}{3}+\dfrac{y^2}{2}-2xy+3x+4$ 的所有驻点，找出极值点，并求极值.`,
  answer: String.raw`驻点 $(1,2)$、$(3,6)$；$(3,6)$ 为极小值点，极小值 $4$；$(1,2)$ 不是极值点`,
  analysis:[
    String.raw`$f_x=x^2-2y+3$，$f_y=y-2x$。`,
    String.raw`令 $f_x=f_y=0$：由 $y=2x$ 代入得 $x^2-4x+3=0$，$x=1$ 或 $x=3$，得驻点 $(1,2)$、$(3,6)$。`,
    String.raw`$A=f_{xx}=2x$，$B=f_{xy}=-2$，$C=f_{yy}=1$。`,
    String.raw`在 $(1,2)$：$A=2$，$AC-B^2=2-4=-2<0$，不是极值点。`,
    String.raw`在 $(3,6)$：$A=6$，$AC-B^2=6-4=2>0$，$A>0$，为极小值点，极小值 $f(3,6)=\dfrac{27}{3}+\dfrac{36}{2}-2\cdot3\cdot6+9+4=9+18-36+13=4$。`
  ], diff:2 }
);
