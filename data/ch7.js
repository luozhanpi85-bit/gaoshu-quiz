/* 期末复习提纲 · 第七章 向量代数与空间解析几何 */
window.QB = window.QB || [];
window.QB.push(
{ id:'o7-1', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'1', type:'fill', topic:'数量积与向量积',
  stem: String.raw`设 $\vec a=(1,1,0)$，$\vec b=(1,0,1)$，则 $(\vec a+\vec b)\cdot(\vec a-\vec b)=$ ______ ，$\vec a\times\vec b=$ ______ .`,
  answer: String.raw`$0$；$\vec a\times\vec b=(1,-1,-1)$`,
  accept:['0;(1,-1,-1)','0, (1,-1,-1)','0；(1,-1,-1)','0;{1,-1,-1}'],
  analysis:[
    String.raw`$(\vec a+\vec b)\cdot(\vec a-\vec b)=|\vec a|^2-|\vec b|^2=(1+1+0)-(1+0+1)=0$。`,
    String.raw`$\vec a\times\vec b=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&1&0\\1&0&1\end{vmatrix}=\big(1\cdot1-0\cdot0,\ 0\cdot1-1\cdot1,\ 1\cdot0-1\cdot1\big)=(1,-1,-1)$。`
  ], diff:1 },

{ id:'o7-2', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'2', type:'calc', topic:'数量积、夹角、向量积',
  stem: String.raw`设 $\vec a=(1,4,1)$，$\vec b=(-1,2,2)$，求 (1) 数量积 $\vec a\cdot\vec b$；(2) $\vec a,\vec b$ 的夹角 $\theta$；(3) 向量积 $\vec a\times\vec b$.`,
  answer: String.raw`(1) $9$；(2) $\theta=\dfrac{\pi}{4}$；(3) $\vec a\times\vec b=(6,-3,6)$`,
  analysis:[
    String.raw`(1) $\vec a\cdot\vec b=1\times(-1)+4\times2+1\times2=-1+8+2=9$。`,
    String.raw`(2) $|\vec a|=\sqrt{1+16+1}=3\sqrt2$，$|\vec b|=\sqrt{1+4+4}=3$，$\cos\theta=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}=\dfrac{9}{9\sqrt2}=\dfrac{\sqrt2}{2}$，故 $\theta=\dfrac\pi4$。`,
    String.raw`(3) $\vec a\times\vec b=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&4&1\\-1&2&2\end{vmatrix}=\big(4\cdot2-1\cdot2,\ 1\cdot(-1)-1\cdot2,\ 1\cdot2-4\cdot(-1)\big)=(6,-3,6)$。`
  ], diff:1 },

{ id:'o7-3', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'3', type:'fill', topic:'平面方程',
  stem: String.raw`若平面 $Ax+By+Cz+D=0$ 经过 $z$ 轴，则 $C^2+D^2=$ ______ ．`,
  answer: String.raw`$0$`,
  accept:['0'],
  analysis:[
    String.raw`平面经过 $z$ 轴 $\iff$ 平面过原点且法向量垂直于 $z$ 轴。`,
    String.raw`过原点 $\Rightarrow D=0$；法向量 $(A,B,C)$ 与 $z$ 轴方向 $(0,0,1)$ 垂直 $\Rightarrow C=0$。`,
    String.raw`所以 $C=0,\ D=0$，$C^2+D^2=0$。`
  ], diff:1 },

{ id:'o7-4', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'4', type:'fill', topic:'平面方程',
  stem: String.raw`若平面 $Ax+By+Cz+D=0$ 与 $z$ 轴垂直，则 $A=B=$ ______ .`,
  answer: String.raw`$0$`,
  accept:['0','0,0','a=b=0'],
  analysis:[
    String.raw`平面与 $z$ 轴垂直 $\iff$ 法向量 $(A,B,C)$ 与 $z$ 轴方向 $(0,0,1)$ 平行。`,
    String.raw`故 $A=0$，$B=0$，$C\ne0$，平面方程形如 $Cz+D=0$（平行于 $xOy$ 面）。`
  ], diff:1 },

{ id:'o7-5', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'5', type:'choice', topic:'平面与坐标轴',
  stem: String.raw`平面 $2x+3z+4=0$ 平行于（　）`,
  options:[String.raw`$x$ 轴`, String.raw`$y$ 轴`, String.raw`$z$ 轴`, String.raw`$zOx$ 平面`],
  answer:'B',
  analysis:[
    String.raw`平面法向量 $\vec n=(2,0,3)$，不含 $y$ 分量，即 $\vec n\perp(0,1,0)$。`,
    String.raw`所以该平面平行于 $y$ 轴（且不过原点，不包含 $y$ 轴）。选 B。`
  ], diff:1 },

{ id:'o7-6', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'6', type:'fill', topic:'平面的点法式方程',
  stem: String.raw`过点 $M(1,2,3)$ 且与连接坐标原点及点 $M$ 的线段 $OM$ 垂直的平面方程为 ______ .`,
  answer: String.raw`$x+2y+3z=14$`,
  accept:['x+2y+3z=14','x+2y+3z-14=0'],
  analysis:[
    String.raw`$\overrightarrow{OM}=(1,2,3)$ 可作为平面的法向量。`,
    String.raw`由点法式：$1(x-1)+2(y-2)+3(z-3)=0$。`,
    String.raw`化简：$x+2y+3z=1+4+9=14$，即 $x+2y+3z-14=0$。`
  ], diff:1 },

{ id:'o7-7', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'7', type:'fill', topic:'空间直线方程',
  stem: String.raw`过点 $(2,0,1)$ 且与平面 $x+2y-5z=0$ 垂直的直线方程为 ______ .`,
  answer: String.raw`$\dfrac{x-2}{1}=\dfrac{y}{2}=\dfrac{z-1}{-5}$`,
  accept:['(x-2)/1=y/2=(z-1)/-5','(x-2)/1=y/2=(z-1)/(-5)','(x-2)=y/2=(z-1)/-5','(x-2)/1=(y-0)/2=(z-1)/-5'],
  analysis:[
    String.raw`直线与平面垂直 $\Rightarrow$ 方向向量 $\vec s\parallel$ 平面法向量 $\vec n=(1,2,-5)$。`,
    String.raw`由点向式：$\dfrac{x-2}{1}=\dfrac{y-0}{2}=\dfrac{z-1}{-5}$。`
  ], diff:1 },

{ id:'o7-8', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'8', type:'choice', topic:'曲面方程',
  stem: String.raw`$\dfrac{x^2}{4}+\dfrac{y^2}{3}=1$ 在空间解析几何中表示（　）`,
  options:[String.raw`椭圆`, String.raw`抛物柱面`, String.raw`球面`, String.raw`椭圆柱面`],
  answer:'D',
  analysis:[
    String.raw`方程中不含 $z$，表示母线平行于 $z$ 轴的柱面。`,
    String.raw`$xOz$ 面上的准线是椭圆 $\dfrac{x^2}{4}+\dfrac{y^2}{3}=1$，故为椭圆柱面。选 D。`
  ], diff:1 },

{ id:'o7-9', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'9', type:'choice', topic:'旋转曲面',
  stem: String.raw`$xOy$ 平面上曲线 $x^2-2y^2=1$ 绕 $y$ 轴旋转一周所得旋转曲面的方程为（　）`,
  options:[String.raw`$x^2-2y^2-2z^2=1$`, String.raw`$x^2-2y^2+z^2=1$`, String.raw`$(x-z)^2-2y^2=1$`, String.raw`$x^2-2(y-z)^2=1$`],
  answer:'A',
  analysis:[
    String.raw`绕 $y$ 轴旋转：$y$ 不变，$x^2$ 换成 $x^2+z^2$。`,
    String.raw`代入得 $(x^2+z^2)-2y^2=1$，即 $x^2-2y^2-2z^2=1$，选 A。`
  ], diff:1 },

{ id:'o7-10', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'10', type:'fill', topic:'旋转曲面',
  stem: String.raw`$xOy$ 平面上的抛物线 $2x^2+1=y$ 绕 $y$ 轴旋转一周所得的曲面方程为 ______ .`,
  answer: String.raw`$2(x^2+z^2)+1=y$`,
  accept:['2(x^2+z^2)+1=y','2x^2+2z^2+1=y','y=2(x^2+z^2)+1','y=2x^2+2z^2+1','2(x²+z²)+1=y'],
  analysis:[
    String.raw`绕 $y$ 轴旋转，$y$ 不变，把 $x^2$ 换成 $x^2+z^2$。`,
    String.raw`得 $2(x^2+z^2)+1=y$，即 $y=2x^2+2z^2+1$，为旋转抛物面。`
  ], diff:1 },

{ id:'o7-11', src:'期末复习提纲', ch:7, chapter:'第七章 向量代数与空间解析几何', no:'11', type:'fill', topic:'旋转曲面',
  stem: String.raw`$yOz$ 平面上的椭圆 $\dfrac{y^2}{2}+\dfrac{z^2}{3}=1$ 绕 $y$ 轴旋转一周所得的曲面方程为 ______ .`,
  answer: String.raw`$\dfrac{y^2}{2}+\dfrac{x^2+z^2}{3}=1$`,
  accept:['y^2/2+(x^2+z^2)/3=1','y^2/2+x^2/3+z^2/3=1','y²/2+(x²+z²)/3=1'],
  analysis:[
    String.raw`曲线在 $yOz$ 面内，绕 $y$ 轴旋转：$y$ 不变，$z^2$ 换成 $x^2+z^2$。`,
    String.raw`得 $\dfrac{y^2}{2}+\dfrac{x^2+z^2}{3}=1$，即 $\dfrac{y^2}{2}+\dfrac{x^2}{3}+\dfrac{z^2}{3}=1$，为旋转椭球面。`
  ], diff:1 }
);
