window.COURSE_DATA = {
  "meta": {
    "title": "线性代数学习平台",
    "subtitle": "同济大学《工程数学 线性代数（第六版）》系统学习与刷题",
    "textbook": "同济大学数学系 编《工程数学 线性代数（第六版）》，高等教育出版社，2014",
    "totalSections": 30,
    "totalHours": 65.0,
    "totalQuestions": 153
  },
  "chapters": [
    {
      "id": "ch01",
      "num": 1,
      "title": "行列式",
      "pages": "p.1–23",
      "hours": 12,
      "sections": [
        {
          "id": "ch01-s1",
          "num": 1,
          "title": "二阶与三阶行列式",
          "pages": "p.1–4",
          "hours": 1.5,
          "kps": [
            {
              "idx": 1,
              "title": "二阶行列式与二元线性方程组",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "三阶行列式与对角线法则",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">1.1 二阶与三阶行列式</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>知道二阶行列式不是凭空规定的，而是从二元线性方程组的消元过程中自然出现的</li><li>会熟练计算二阶、三阶行列式（对角线法则）</li><li>知道对角线法则只适用于二阶、三阶，四阶及以上需要新的定义</li></ul>\n<h2 class=\"md-h2\">先弄清楚这一节在干什么</h2>\n<p>中学里解二元一次方程组，常用的方法是代入或加减消元。比如</p>\n<div class=\"math-display\">$$\n\\begin{cases}\n2x+3y=8,\\\\\nx-y=-1.\n\\end{cases}\n$$</div>\n<p>由第二个方程得 <span class=\"math-inline\">\\(x=y-1\\)</span>，代入第一个方程：</p>\n<div class=\"math-display\">$$\n2(y-1)+3y=8\\Longrightarrow 5y=10\\Longrightarrow y=2,\\quad x=1.\n$$</div>\n<p>这个方法当然能做出来，但有一个问题：每次遇到新的数字都要重新算一遍。我们想知道：对于一般的二元线性方程组，能不能直接写出一个通用公式？这个公式里会反复出现同一个数</p>\n<div class=\"math-display\">$$\na_{11}a_{22}-a_{12}a_{21}.\n$$</div>\n<p>为了不用每次都写这么长的一串式子，数学家给它取了一个名字和记号，这就是<strong>行列式</strong>。</p>\n<p>所以，行列式不是强行背下来的新东西，它本质上就是“解方程组时出现的一个数”。这一节先把二阶、三阶行列式讲清楚，后面再推广到 <span class=\"math-inline\">\\(n\\)</span> 阶。</p>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>二阶行列式与二元线性方程组</h2>\n<h3 class=\"md-h3\">1. 从一般二元方程组消元</h3>\n<p>考虑一般的二元线性方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\na_{11}x_1+a_{12}x_2=b_1, &amp;(1)\\\\\na_{21}x_1+a_{22}x_2=b_2. &amp;(2)\n\\end{cases}\n$$</div>\n<p>我们的目标是消去 <span class=\"math-inline\">\\(x_2\\)</span>，只留下 <span class=\"math-inline\">\\(x_1\\)</span>。两个方程里 <span class=\"math-inline\">\\(x_2\\)</span> 的系数不同：第 (1) 个方程里是 <span class=\"math-inline\">\\(a_{12}\\)</span>，第 (2) 个方程里是 <span class=\"math-inline\">\\(a_{22}\\)</span>。要用加减消元把 <span class=\"math-inline\">\\(x_2\\)</span> 消掉，就要先把这两个系数“对齐”成同一个数：把第 (1) 个方程<strong>整条</strong>乘以 <span class=\"math-inline\">\\(a_{22}\\)</span>，把第 (2) 个方程<strong>整条</strong>乘以 <span class=\"math-inline\">\\(a_{12}\\)</span>，这样两个方程中 <span class=\"math-inline\">\\(x_2\\)</span> 的系数都变成 <span class=\"math-inline\">\\(a_{12}a_{22}\\)</span>。</p>\n<ul><li>把第一个方程两边乘以 <span class=\"math-inline\">\\(a_{22}\\)</span>（注意是整条方程每一项都乘，等号右边也要乘）：</li></ul>\n<div class=\"math-display\">$$\n  a_{11}a_{22}x_1+a_{12}a_{22}x_2=b_1a_{22}. \\tag{3}\n  $$</div>\n<ul><li>把第二个方程两边乘以 <span class=\"math-inline\">\\(a_{12}\\)</span>：</li></ul>\n<div class=\"math-display\">$$\n  a_{21}a_{12}x_1+a_{22}a_{12}x_2=b_2a_{12}. \\tag{4}\n  $$</div>\n<ul><li>用 <span class=\"math-inline\">\\((3)-(4)\\)</span>，左边逐项相减。<span class=\"math-inline\">\\(x_1\\)</span> 的项是</li></ul>\n<div class=\"math-display\">$$\n  a_{11}a_{22}x_1-a_{21}a_{12}x_1=(a_{11}a_{22}-a_{12}a_{21})x_1,\n  $$</div>\n<p>  <span class=\"math-inline\">\\(x_2\\)</span> 的项是</p>\n<div class=\"math-display\">$$\n  a_{12}a_{22}x_2-a_{22}a_{12}x_2=0,\n  $$</div>\n<p>  因为 <span class=\"math-inline\">\\(a_{12}a_{22}\\)</span> 与 <span class=\"math-inline\">\\(a_{22}a_{12}\\)</span> 完全相同，正好抵消。右边逐项相减得 <span class=\"math-inline\">\\(b_1a_{22}-b_2a_{12}\\)</span>。合起来就是</p>\n<div class=\"math-display\">$$\n  (a_{11}a_{22}-a_{12}a_{21})x_1=b_1a_{22}-a_{12}b_2.\n  $$</div>\n<p>只要 <span class=\"math-inline\">\\(a_{11}a_{22}-a_{12}a_{21}\\ne 0\\)</span>，两边同时除以它，就有</p>\n<div class=\"math-display\">$$\nx_1=\\frac{b_1a_{22}-a_{12}b_2}{a_{11}a_{22}-a_{12}a_{21}}.\n$$</div>\n<p>再消去 <span class=\"math-inline\">\\(x_1\\)</span> 求 <span class=\"math-inline\">\\(x_2\\)</span>。这一次两个方程里 <span class=\"math-inline\">\\(x_1\\)</span> 的系数分别是 <span class=\"math-inline\">\\(a_{11}\\)</span> 和 <span class=\"math-inline\">\\(a_{21}\\)</span>，所以把 <span class=\"math-inline\">\\((1)\\)</span> 整条乘以 <span class=\"math-inline\">\\(a_{21}\\)</span>、<span class=\"math-inline\">\\((2)\\)</span> 整条乘以 <span class=\"math-inline\">\\(a_{11}\\)</span>，让 <span class=\"math-inline\">\\(x_1\\)</span> 的系数都变成 <span class=\"math-inline\">\\(a_{11}a_{21}\\)</span>：</p>\n<div class=\"math-display\">$$\n\\begin{aligned}\na_{11}a_{21}x_1+a_{12}a_{21}x_2&amp;=b_1a_{21}, \\tag{5}\\\\\na_{21}a_{11}x_1+a_{22}a_{11}x_2&amp;=b_2a_{11}. \\tag{6}\n\\end{aligned}\n$$</div>\n<p>用 <span class=\"math-inline\">\\((5)-(6)\\)</span>：<span class=\"math-inline\">\\(x_1\\)</span> 的项 <span class=\"math-inline\">\\(a_{11}a_{21}x_1-a_{21}a_{11}x_1=0\\)</span> 抵消；<span class=\"math-inline\">\\(x_2\\)</span> 的项是</p>\n<div class=\"math-display\">$$\na_{12}a_{21}x_2-a_{22}a_{11}x_2=(a_{12}a_{21}-a_{22}a_{11})x_2,\n$$</div>\n<p>右边是 <span class=\"math-inline\">\\(b_1a_{21}-b_2a_{11}\\)</span>，所以</p>\n<div class=\"math-display\">$$\n(a_{12}a_{21}-a_{22}a_{11})x_2=b_1a_{21}-b_2a_{11}.\n$$</div>\n<p>注意此时 <span class=\"math-inline\">\\(x_2\\)</span> 前面的系数是 <span class=\"math-inline\">\\(a_{12}a_{21}-a_{22}a_{11}\\)</span>，与求 <span class=\"math-inline\">\\(x_1\\)</span> 时的分母 <span class=\"math-inline\">\\(a_{11}a_{22}-a_{12}a_{21}\\)</span> 符号相反。把等式两边同时乘以 <span class=\"math-inline\">\\(-1\\)</span>，就得到</p>\n<div class=\"math-display\">$$\n(a_{11}a_{22}-a_{12}a_{21})x_2=b_2a_{11}-b_1a_{21}=a_{11}b_2-a_{21}b_1,\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nx_2=\\frac{a_{11}b_2-a_{21}b_1}{a_{11}a_{22}-a_{12}a_{21}}.\n$$</div>\n<p>观察这两个结果，分母都是同一个数 <span class=\"math-inline\">\\(a_{11}a_{22}-a_{12}a_{21}\\)</span>。为了书写方便，把它记成</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11} &amp; a_{12}\\\\\na_{21} &amp; a_{22}\n\\end{vmatrix}\n=a_{11}a_{22}-a_{12}a_{21}.\n$$</div>\n<h3 class=\"md-h3\">2. 二阶行列式的定义</h3>\n<p>我们把由 <span class=\"math-inline\">\\(2\\times 2\\)</span> 个数排成的数表，用两条竖线括起来，定义为一个数：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11} &amp; a_{12}\\\\\na_{21} &amp; a_{22}\n\\end{vmatrix}\n=a_{11}a_{22}-a_{12}a_{21}.\n$$</div>\n<p>这里的几个记号要弄清楚：</p>\n<ul><li><span class=\"math-inline\">\\(a_{ij}\\)</span>：第一个下标 <span class=\"math-inline\">\\(i\\)</span> 表示它在第 <span class=\"math-inline\">\\(i\\)</span> 行，第二个下标 <span class=\"math-inline\">\\(j\\)</span> 表示它在第 <span class=\"math-inline\">\\(j\\)</span> 列。</li><li>例如 <span class=\"math-inline\">\\(a_{12}\\)</span> 是第 <span class=\"math-inline\">\\(1\\)</span> 行第 <span class=\"math-inline\">\\(2\\)</span> 列的元素；</li><li><span class=\"math-inline\">\\(a_{21}\\)</span> 是第 <span class=\"math-inline\">\\(2\\)</span> 行第 <span class=\"math-inline\">\\(1\\)</span> 列的元素。</li><li>竖线 <span class=\"math-inline\">\\(|\\ \\cdot\\ |\\)</span> 表示“求行列式的值”，结果是一个<strong>数</strong>，不是一张表。</li><li>计算规律：<strong>左上乘右下，减去右上乘左下</strong>，也就是</li></ul>\n<div class=\"math-display\">$$\n  a_{11}a_{22}-a_{12}a_{21},\n  $$</div>\n<p>  即“主对角线乘积减副对角线乘积”。</p>\n<h3 class=\"md-h3\">3. 用行列式表示二元方程组的解</h3>\n<p>把消元得到的两个公式用行列式记号写出来：</p>\n<p>分子 <span class=\"math-inline\">\\(b_1a_{22}-a_{12}b_2\\)</span> 正好是</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\nb_1 &amp; a_{12}\\\\\nb_2 &amp; a_{22}\n\\end{vmatrix}\n=b_1a_{22}-a_{12}b_2.\n$$</div>\n<p>它和系数行列式 <span class=\"math-inline\">\\(D\\)</span> 长得一样，只是把<strong>第一列</strong>的 <span class=\"math-inline\">\\(a_{11},a_{21}\\)</span> 换成了常数项 <span class=\"math-inline\">\\(b_1,b_2\\)</span>。</p>\n<p>分子 <span class=\"math-inline\">\\(a_{11}b_2-a_{21}b_1\\)</span> 正好是</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11} &amp; b_1\\\\\na_{21} &amp; b_2\n\\end{vmatrix}\n=a_{11}b_2-a_{21}b_1.\n$$</div>\n<p>它则是把<strong>第二列</strong>换成了常数项。</p>\n<p>为什么可以按“换列”来记？因为列的次序正好对应未知数的次序：</p>\n<ul><li>系数行列式 <span class=\"math-inline\">\\(D\\)</span> 的<strong>第 1 列</strong> <span class=\"math-inline\">\\((a_{11},a_{21})^T\\)</span> 正好是 <span class=\"math-inline\">\\(x_1\\)</span> 的系数，<strong>第 2 列</strong> <span class=\"math-inline\">\\((a_{12},a_{22})^T\\)</span> 正好是 <span class=\"math-inline\">\\(x_2\\)</span> 的系数；</li><li>常数项 <span class=\"math-inline\">\\((b_1,b_2)^T\\)</span> 是一列独立的数；</li><li>求 <span class=\"math-inline\">\\(x_1\\)</span> 时，分子里出现的是 <span class=\"math-inline\">\\(b_1a_{22}-a_{12}b_2\\)</span>，其中 <span class=\"math-inline\">\\(b_1,b_2\\)</span> 恰好站在原来第 1 列 <span class=\"math-inline\">\\(a_{11},a_{21}\\)</span> 的位置上，第 2 列 <span class=\"math-inline\">\\(a_{12},a_{22}\\)</span> 没动，所以 <span class=\"math-inline\">\\(D_1\\)</span> 就是“把第 1 列换成常数项”；</li><li>求 <span class=\"math-inline\">\\(x_2\\)</span> 时同理，<span class=\"math-inline\">\\(b_1,b_2\\)</span> 站在原来第 2 列 <span class=\"math-inline\">\\(a_{12},a_{22}\\)</span> 的位置上，第 1 列没动，所以 <span class=\"math-inline\">\\(D_2\\)</span> 是“把第 2 列换成常数项”。</li></ul>\n<p>注意是<strong>换列</strong>而不是<strong>换行</strong>：每一列对应一个未知数，每一行对应一个方程，行和某个未知数没有一一对应关系。还要注意常数项要按原来的行顺序填——<span class=\"math-inline\">\\(b_1\\)</span> 来自第一个方程就填在第一行，<span class=\"math-inline\">\\(b_2\\)</span> 来自第二个方程就填在第二行，不能上下颠倒。</p>\n<p>把上面的推导串起来看：</p>\n<div class=\"math-display\">$$\n\\text{两个方程}\n\\Longrightarrow \\text{乘系数使某未知数的系数对齐}\n\\Longrightarrow \\text{相减消掉它}\n\\Longrightarrow \\text{剩下的未知数前出现同一个数 } a_{11}a_{22}-a_{12}a_{21}\n$$</div>\n<div class=\"math-display\">$$\n\\Longrightarrow \\text{把这个共同的分母记为 } D\n\\Longrightarrow \\text{两个分子分别正好是 } D_1,D_2\n\\Longrightarrow x_1=\\frac{D_1}{D},\\quad x_2=\\frac{D_2}{D}.\n$$</div>\n<p>所以 <span class=\"math-inline\">\\(D_1,D_2\\)</span> 不是新规定，它们只是把消元得到的分子用行列式记号写出来；“换列”则是因为列对应未知数。</p>\n<p>于是当</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\na_{11} &amp; a_{12}\\\\\na_{21} &amp; a_{22}\n\\end{vmatrix}\\ne 0\n$$</div>\n<p>时，方程组有唯一解</p>\n<div class=\"math-display\">$$\nx_1=\\frac{D_1}{D},\\qquad x_2=\\frac{D_2}{D},\n$$</div>\n<p>其中</p>\n<div class=\"math-display\">$$\nD_1=\\begin{vmatrix}\nb_1 &amp; a_{12}\\\\\nb_2 &amp; a_{22}\n\\end{vmatrix},\\qquad\nD_2=\\begin{vmatrix}\na_{11} &amp; b_1\\\\\na_{21} &amp; b_2\n\\end{vmatrix}.\n$$</div>\n<p>这就是<strong>克拉默法则</strong>在二元一次方程组中的情形（一般情形的克拉默法则会在 2.4 节系统讲）。现在先把它当成消元公式的简写即可。</p>\n<blockquote><p>注意：这里必须强调 <span class=\"math-inline\">\\(D\\ne 0\\)</span>。如果 <span class=\"math-inline\">\\(D=0\\)</span>，上面的除法不能做，方程组可能无解，也可能有无穷多解。这两种情况本章一般不展开，后面第三章会用秩来彻底分类。</p></blockquote>\n<h3 class=\"md-h3\">4. 例题：一步步用行列式解方程组</h3>\n<p>解方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\n2x+3y=8,\\\\\nx-y=-1.\n\\end{cases}\n$$</div>\n<p><strong>第一步：找出系数和常数项。</strong></p>\n<p>对比一般形式，有</p>\n<div class=\"math-display\">$$\na_{11}=2,\\quad a_{12}=3,\\quad a_{21}=1,\\quad a_{22}=-1,\\quad b_1=8,\\quad b_2=-1.\n$$</div>\n<p><strong>第二步：算系数行列式 <span class=\"math-inline\">\\(D\\)</span>。</strong></p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n2 &amp; 3\\\\\n1 &amp; -1\n\\end{vmatrix}\n=2\\times(-1)-3\\times1=-2-3=-5.\n$$</div>\n<p>因为 <span class=\"math-inline\">\\(D=-5\\ne 0\\)</span>，所以可以用公式。</p>\n<p><strong>第三步：算 <span class=\"math-inline\">\\(D_1\\)</span>：把第一列换成常数项。</strong></p>\n<div class=\"math-display\">$$\nD_1=\\begin{vmatrix}\n8 &amp; 3\\\\\n-1 &amp; -1\n\\end{vmatrix}\n=8\\times(-1)-3\\times(-1)=-8+3=-5.\n$$</div>\n<p>要特别注意：原来的第二列 <span class=\"math-inline\">\\(3,-1\\)</span> 没动，只换了第一列。</p>\n<p><strong>第四步：算 <span class=\"math-inline\">\\(D_2\\)</span>：把第二列换成常数项。</strong></p>\n<div class=\"math-display\">$$\nD_2=\\begin{vmatrix}\n2 &amp; 8\\\\\n1 &amp; -1\n\\end{vmatrix}\n=2\\times(-1)-8\\times1=-2-8=-10.\n$$</div>\n<p><strong>第五步：求 <span class=\"math-inline\">\\(x,y\\)</span>。</strong></p>\n<div class=\"math-display\">$$\nx=\\frac{D_1}{D}=\\frac{-5}{-5}=1,\\qquad\ny=\\frac{D_2}{D}=\\frac{-10}{-5}=2.\n$$</div>\n<p><strong>第六步：代回原方程组检查。</strong></p>\n<ul><li>第一个方程：<span class=\"math-inline\">\\(2\\times1+3\\times2=2+6=8\\)</span>，成立；</li><li>第二个方程：<span class=\"math-inline\">\\(1-2=-1\\)</span>，成立。</li></ul>\n<p>所以解为 <span class=\"math-inline\">\\(x=1,\\ y=2\\)</span>，和中学代入消元得到的结果一致。</p>\n<h3 class=\"md-h3\">5. 再看一个“行列式为零”的例子</h3>\n<p>方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\nx+y=1,\\\\\n2x+2y=3.\n\\end{cases}\n$$</div>\n<p>它的系数行列式</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}1&amp;1\\\\2&amp;2\\end{vmatrix}=1\\times2-1\\times2=0.\n$$</div>\n<p>这时不能写成 <span class=\"math-inline\">\\(x=D_1/D\\)</span>，因为分母是 <span class=\"math-inline\">\\(0\\)</span>。实际上，第一个方程乘 <span class=\"math-inline\">\\(2\\)</span> 是 <span class=\"math-inline\">\\(2x+2y=2\\)</span>，和第二个方程 <span class=\"math-inline\">\\(2x+2y=3\\)</span> 矛盾，所以方程组<strong>无解</strong>。这说明 <span class=\"math-inline\">\\(D=0\\)</span> 时不能直接用公式，必须先判断方程组的解的情况。</p>\n<p>如果第二个方程是 <span class=\"math-inline\">\\(2x+2y=2\\)</span>，那么 <span class=\"math-inline\">\\(D\\)</span> 仍然是 <span class=\"math-inline\">\\(0\\)</span>，但两个方程表示同一条直线，方程组有<strong>无穷多解</strong>。所以 <span class=\"math-inline\">\\(D=0\\)</span> 并不等于无解，只是不能直接用除法得到唯一的 <span class=\"math-inline\">\\(x,y\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>三阶行列式与对角线法则</h2>\n<h3 class=\"md-h3\">1. 三阶行列式是怎么来的、怎么定义</h3>\n<p>三阶行列式的六项和正负号不是硬规定的，它可以像二阶那样，从解三元线性方程组的过程里推导出来。</p>\n<p>考虑三元线性方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\na_{11}x_1+a_{12}x_2+a_{13}x_3=b_1, &amp;(1)\\\\\na_{21}x_1+a_{22}x_2+a_{23}x_3=b_2, &amp;(2)\\\\\na_{31}x_1+a_{32}x_2+a_{33}x_3=b_3. &amp;(3)\n\\end{cases}\n$$</div>\n<p>先消去 <span class=\"math-inline\">\\(x_1\\)</span>。</p>\n<ul><li>用 <span class=\"math-inline\">\\((1)\\times a_{21}-(2)\\times a_{11}\\)</span>，得到</li></ul>\n<div class=\"math-display\">$$\n  (a_{12}a_{21}-a_{11}a_{22})x_2+(a_{13}a_{21}-a_{11}a_{23})x_3=b_1a_{21}-b_2a_{11}. \\tag{7}\n  $$</div>\n<ul><li>用 <span class=\"math-inline\">\\((1)\\times a_{31}-(3)\\times a_{11}\\)</span>，得到</li></ul>\n<div class=\"math-display\">$$\n  (a_{12}a_{31}-a_{11}a_{32})x_2+(a_{13}a_{31}-a_{11}a_{33})x_3=b_1a_{31}-b_3a_{11}. \\tag{8}\n  $$</div>\n<p>现在 <span class=\"math-inline\">\\((7)\\)</span>、<span class=\"math-inline\">\\((8)\\)</span> 是一个只含 <span class=\"math-inline\">\\(x_2,x_3\\)</span> 的二元线性方程组。按照二阶行列式的定义，它的系数行列式是</p>\n<div class=\"math-display\">$$\n\\begin{aligned}\n\\Delta={}&amp;(a_{12}a_{21}-a_{11}a_{22})(a_{13}a_{31}-a_{11}a_{33})\\\\\n&amp;-(a_{13}a_{21}-a_{11}a_{23})(a_{12}a_{31}-a_{11}a_{32}).\n\\end{aligned}\n$$</div>\n<p>把它展开：</p>\n<div class=\"math-display\">$$\n\\begin{aligned}\n\\Delta={}&amp;\na_{12}a_{21}a_{13}a_{31}-a_{11}a_{12}a_{21}a_{33}-a_{11}a_{22}a_{13}a_{31}+a_{11}^2a_{22}a_{33}\\\\\n&amp;-\\bigl(a_{13}a_{21}a_{12}a_{31}-a_{11}a_{13}a_{21}a_{32}-a_{11}a_{23}a_{12}a_{31}+a_{11}^2a_{23}a_{32}\\bigr).\n\\end{aligned}\n$$</div>\n<p>其中两个四次项 <span class=\"math-inline\">\\(a_{12}a_{21}a_{13}a_{31}\\)</span> 与 <span class=\"math-inline\">\\(a_{13}a_{21}a_{12}a_{31}\\)</span> 相同，正好抵消。剩下的每一项都含有公因子 <span class=\"math-inline\">\\(a_{11}\\)</span>，提出 <span class=\"math-inline\">\\(a_{11}\\)</span> 得</p>\n<div class=\"math-display\">$$\n\\begin{aligned}\n\\Delta={}&amp;a_{11}\\bigl(a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}\\\\\n&amp;\\qquad\\quad-a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}\\bigr).\n\\end{aligned}\n$$</div>\n<p>当 <span class=\"math-inline\">\\(a_{11}\\ne 0\\)</span> 时，约去公因子 <span class=\"math-inline\">\\(a_{11}\\)</span>，括号里就是解这个三元方程组时出现的系数式。也就是说，这六项以及哪些取正、哪些取负，都是由二元行列式公式继续消元、展开<strong>算出来</strong>的，不是凭感觉规定的。</p>\n<p>严格地说，上面的消元过程假设了 <span class=\"math-inline\">\\(a_{11}\\ne 0\\)</span>；如果 <span class=\"math-inline\">\\(a_{11}=0\\)</span>，可以换一个非零的元素先消元，最终整理出来的还是同一个六项式。因此教材直接用这个六项式来定义三阶行列式。</p>\n<p>由 <span class=\"math-inline\">\\(3\\times3\\)</span> 个数排成</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11} &amp; a_{12} &amp; a_{13}\\\\\na_{21} &amp; a_{22} &amp; a_{23}\\\\\na_{31} &amp; a_{32} &amp; a_{33}\n\\end{vmatrix}\n$$</div>\n<p>这样的记号称为<strong>三阶行列式</strong>。它也是一个数，等于下面六项的代数和：</p>\n<p><strong>取正号的三项：</strong></p>\n<div class=\"math-display\">$$\na_{11}a_{22}a_{33},\\qquad\na_{12}a_{23}a_{31},\\qquad\na_{13}a_{21}a_{32};\n$$</div>\n<p><strong>取负号的三项：</strong></p>\n<div class=\"math-display\">$$\na_{13}a_{22}a_{31},\\qquad\na_{12}a_{21}a_{33},\\qquad\na_{11}a_{23}a_{32}.\n$$</div>\n<p>合起来写成</p>\n<div class=\"math-display\">$$\n\\begin{aligned}\n\\begin{vmatrix}\na_{11} &amp; a_{12} &amp; a_{13}\\\\\na_{21} &amp; a_{22} &amp; a_{23}\\\\\na_{31} &amp; a_{32} &amp; a_{33}\n\\end{vmatrix}\n={}&amp;a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}\\\\\n&amp;-a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}.\n\\end{aligned}\n$$</div>\n<h3 class=\"md-h3\">2. 六项是怎么取出来的、怎么记住</h3>\n<p>前面已经推导出六项和它们的正负号。下面这套枚举和符号判断，是为了算题时<strong>不用死记公式也能把六项写对</strong>，并不是另一套新规定。下面要讲的“数逆序对数”和<strong>对角线法则</strong>，都只是帮你快速记住这六项的<strong>记忆方法</strong>，不是符号的来源；符号真正的来源是前面第 1 小节从消元推导出的那个六项式。</p>\n<p><strong>取数规则：</strong> 每一项都是三个数的乘积，而且这三个数满足</p>\n<ul><li>第 1 行取一个，第 2 行取一个，第 3 行取一个；</li><li>三列不能重复，也就是每个数来自不同的列。</li></ul>\n<p>按这个规则，从第 1 行开始分支列举：</p>\n<pre><code>第 1 行先选：有 3 种选择\n│\n├─ 选第 1 列 a11              （还剩第 2、3 列）\n│   ├─ 第 2 行选第 2 列 a22  → 第 3 行只能选第 3 列 a33\n│   │                         → a11 · a22 · a33\n│   └─ 第 2 行选第 3 列 a23  → 第 3 行只能选第 2 列 a32\n│                             → a11 · a23 · a32\n│\n├─ 选第 2 列 a12              （还剩第 1、3 列）\n│   ├─ 第 2 行选第 1 列 a21  → 第 3 行只能选第 3 列 a33\n│   │                         → a12 · a21 · a33\n│   └─ 第 2 行选第 3 列 a23  → 第 3 行只能选第 1 列 a31\n│                             → a12 · a23 · a31\n│\n└─ 选第 3 列 a13              （还剩第 1、2 列）\n    ├─ 第 2 行选第 1 列 a21  → 第 3 行只能选第 2 列 a32\n    │                         → a13 · a21 · a32\n    └─ 第 2 行选第 2 列 a22  → 第 3 行只能选第 1 列 a31\n                              → a13 · a22 · a31</code></pre>\n<p>数一下：</p>\n<ul><li>第 1 行有 <strong>3</strong> 种选法；</li><li>第 1 行选定后，第 2 行只能从剩下两列里选，有 <strong>2</strong> 种选法；</li><li>前两行选定后，只剩 1 列，第 3 行没得选，只有 <strong>1</strong> 种选法。</li></ul>\n<p>所以一共 <span class=\"math-inline\">\\(3\\times2\\times1=6\\)</span> 种。</p>\n<p>这 6 种取到的列号顺序正好是</p>\n<div class=\"math-display\">$$\n123,\\ 132,\\ 213,\\ 231,\\ 312,\\ 321,\n$$</div>\n<p>也就是 <span class=\"math-inline\">\\(1,2,3\\)</span> 的全部排列。反过来说，像 <span class=\"math-inline\">\\(a_{11}a_{22}a_{31}\\)</span> 这种取法，第 1 列用了两次，违反“每列不重复”，所以不在六项里。</p>\n<p><strong>正负号怎么定（这是重点）：</strong> 每一项的正负号不能凭感觉，有一个固定做法。</p>\n<p><strong>第一步：</strong> 按第 1、2、3 行的顺序，把这一项取到的列号写成三个数字。比如 <span class=\"math-inline\">\\(a_{12}a_{23}a_{31}\\)</span>，三个数的行号依次是 1、2、3，对应的列号依次是 2、3、1，记成列号串 <span class=\"math-inline\">\\(231\\)</span>。</p>\n<p><strong>第二步：</strong> 数这个列号串里有多少对“前面大、后面小”的数。</p>\n<p>先说明“一对”怎么数：三个数字排成一串，任取一个靠前的数字和一个靠后的数字比较，就得到一对。三个数字一共有 3 个位置对：</p>\n<ul><li>第 1 个数和第 2 个数；</li><li>第 1 个数和第 3 个数；</li><li>第 2 个数和第 3 个数。</li></ul>\n<p>如果这一对里<strong>靠前的数字比靠后的数字大</strong>，就算一个“前大后小”的对；否则不算。注意只看靠前的位置，不能反过来比。</p>\n<p>例如 <span class=\"math-inline\">\\(231\\)</span>：</p>\n<ul><li>第 1 个数 2 和第 2 个数 3：<span class=\"math-inline\">\\(2&lt;3\\)</span>，不算；</li><li>第 1 个数 2 和第 3 个数 1：<span class=\"math-inline\">\\(2&gt;1\\)</span>，算 1 对；</li><li>第 2 个数 3 和第 3 个数 1：<span class=\"math-inline\">\\(3&gt;1\\)</span>，算 1 对。</li></ul>\n<p>所以 <span class=\"math-inline\">\\(231\\)</span> 共有 <span class=\"math-inline\">\\(1+1=2\\)</span> 对。</p>\n<p>例如 <span class=\"math-inline\">\\(321\\)</span>：</p>\n<ul><li>3 和 2：<span class=\"math-inline\">\\(3&gt;2\\)</span>，算 1 对；</li><li>3 和 1：<span class=\"math-inline\">\\(3&gt;1\\)</span>，算 1 对；</li><li>2 和 1：<span class=\"math-inline\">\\(2&gt;1\\)</span>，算 1 对。</li></ul>\n<p>所以 <span class=\"math-inline\">\\(321\\)</span> 共有 <span class=\"math-inline\">\\(1+1+1=3\\)</span> 对。</p>\n<p>也可以从左往右逐个看，每个数只数它右边比它小的数有几个：</p>\n<ul><li><span class=\"math-inline\">\\(312\\)</span>：数字 3 右边有 1、2，两个都比 3 小，算 2 对；数字 1 右边只有 2，不比 1 小；数字 2 右边没有数。合计 <span class=\"math-inline\">\\(2+0+0=2\\)</span> 对。</li><li><span class=\"math-inline\">\\(231\\)</span>：2 右边比它小的有 1，算 1 对；3 右边比它小的有 1，算 1 对；1 右边没有数。合计 <span class=\"math-inline\">\\(1+1+0=2\\)</span> 对。</li></ul>\n<p>六个列号串的结果如下：</p>\n<ul><li><span class=\"math-inline\">\\(123\\)</span>：没有“前大后小”的对，0 对；</li><li><span class=\"math-inline\">\\(132\\)</span>：只有 <span class=\"math-inline\">\\((3,2)\\)</span>，1 对；</li><li><span class=\"math-inline\">\\(213\\)</span>：只有 <span class=\"math-inline\">\\((2,1)\\)</span>，1 对；</li><li><span class=\"math-inline\">\\(231\\)</span>：<span class=\"math-inline\">\\((2,1)\\)</span>、<span class=\"math-inline\">\\((3,1)\\)</span>，2 对；</li><li><span class=\"math-inline\">\\(312\\)</span>：<span class=\"math-inline\">\\((3,1)\\)</span>、<span class=\"math-inline\">\\((3,2)\\)</span>，2 对；</li><li><span class=\"math-inline\">\\(321\\)</span>：<span class=\"math-inline\">\\((3,2)\\)</span>、<span class=\"math-inline\">\\((3,1)\\)</span>、<span class=\"math-inline\">\\((2,1)\\)</span>，3 对。</li></ul>\n<p><strong>第三步：</strong> 看对数的奇偶：</p>\n<ul><li>对数是<strong>偶数</strong>（0、2、4、…）→ 这项取<strong>正号</strong>；</li><li>对数是<strong>奇数</strong>（1、3、5、…）→ 这项取<strong>负号</strong>。</li></ul>\n<p>把六项全部数一遍：</p>\n<div class=\"table-wrap\"><table><thead><tr><th>项</th><th>列号串</th><th>“前大后小”的数对</th><th>对数</th><th>正负号</th></tr></thead><tbody><tr><td><span class=\"math-inline\">\\(a_{11}a_{22}a_{33}\\)</span></td><td><span class=\"math-inline\">\\(123\\)</span></td><td>无</td><td>0（偶）</td><td>正</td></tr><tr><td><span class=\"math-inline\">\\(a_{11}a_{23}a_{32}\\)</span></td><td><span class=\"math-inline\">\\(132\\)</span></td><td><span class=\"math-inline\">\\((3,2)\\)</span></td><td>1（奇）</td><td>负</td></tr><tr><td><span class=\"math-inline\">\\(a_{12}a_{21}a_{33}\\)</span></td><td><span class=\"math-inline\">\\(213\\)</span></td><td><span class=\"math-inline\">\\((2,1)\\)</span></td><td>1（奇）</td><td>负</td></tr><tr><td><span class=\"math-inline\">\\(a_{12}a_{23}a_{31}\\)</span></td><td><span class=\"math-inline\">\\(231\\)</span></td><td><span class=\"math-inline\">\\((2,1),(3,1)\\)</span></td><td>2（偶）</td><td>正</td></tr><tr><td><span class=\"math-inline\">\\(a_{13}a_{21}a_{32}\\)</span></td><td><span class=\"math-inline\">\\(312\\)</span></td><td><span class=\"math-inline\">\\((3,1),(3,2)\\)</span></td><td>2（偶）</td><td>正</td></tr><tr><td><span class=\"math-inline\">\\(a_{13}a_{22}a_{31}\\)</span></td><td><span class=\"math-inline\">\\(321\\)</span></td><td><span class=\"math-inline\">\\((3,2),(3,1),(2,1)\\)</span></td><td>3（奇）</td><td>负</td></tr></tbody></table></div>\n<p>所以正号的三项是 <span class=\"math-inline\">\\(a_{11}a_{22}a_{33}\\)</span>、<span class=\"math-inline\">\\(a_{12}a_{23}a_{31}\\)</span>、<span class=\"math-inline\">\\(a_{13}a_{21}a_{32}\\)</span>；负号的三项是 <span class=\"math-inline\">\\(a_{11}a_{23}a_{32}\\)</span>、<span class=\"math-inline\">\\(a_{12}a_{21}a_{33}\\)</span>、<span class=\"math-inline\">\\(a_{13}a_{22}a_{31}\\)</span>。</p>\n<p>注意：读列号串时一定要<strong>按第 1、2、3 行的顺序</strong>读列号，不能按列号大小顺序重排，否则会把符号搞乱。</p>\n<p>这种“前面大、后面小”的数对，下一节会正式叫作<strong>逆序</strong>，数对的个数叫<strong>逆序数</strong>。下一节会把这些符号规律整理成逆序数的语言；这只是把前面推导出的结果统一表达、方便推广到 <span class=\"math-inline\">\\(n\\)</span> 阶，不是另一个新的规定。对三阶来说，逆序数奇偶的判断和我们前面推导出的六个符号完全一致。现在判断三阶六项的正负号，用上面的表最稳妥。</p>\n<p>也可以记一个更快的规律：<span class=\"math-inline\">\\(123,231,312\\)</span> 这三组是把 <span class=\"math-inline\">\\(123\\)</span> 整体循环移动得到的，它们“前大后小”的对数都是偶数，取正号；另外三组 <span class=\"math-inline\">\\(132,213,321\\)</span> 的对数都是奇数，取负号。</p>\n<p><strong>对角线法则：</strong> 直接死记六项容易漏项，也可以按“对角线方向”来记：</p>\n<ul><li>从左上到右下方向的三条“斜线”取正号：</li><li>主对角线：<span class=\"math-inline\">\\(a_{11}a_{22}a_{33}\\)</span>；</li><li>平行于主对角线的两项：<span class=\"math-inline\">\\(a_{12}a_{23}a_{31}\\)</span>、<span class=\"math-inline\">\\(a_{13}a_{21}a_{32}\\)</span>；</li><li>从右上到左下方向的三条“斜线”取负号：</li><li>副对角线：<span class=\"math-inline\">\\(a_{13}a_{22}a_{31}\\)</span>；</li><li>平行于副对角线的两项：<span class=\"math-inline\">\\(a_{12}a_{21}a_{33}\\)</span>、<span class=\"math-inline\">\\(a_{11}a_{23}a_{32}\\)</span>。</li></ul>\n<p>这就是通常说的<strong>对角线法则</strong>。可以在 <span class=\"math-inline\">\\(3\\times3\\)</span> 数表右边再抄两列，斜着看：</p>\n<pre><code>a11  a12  a13 | a11  a12\na21  a22  a23 | a21  a22\na31  a32  a33 | a31  a32</code></pre>\n<p>从左上往右下斜着读，三条线依次是 <span class=\"math-inline\">\\(a_{11}a_{22}a_{33}\\)</span>、<span class=\"math-inline\">\\(a_{12}a_{23}a_{31}\\)</span>、<span class=\"math-inline\">\\(a_{13}a_{21}a_{32}\\)</span>，都取正号；从右上往左下反方向斜着读（越过边界就从另一侧接着读），三条线依次是 <span class=\"math-inline\">\\(a_{13}a_{22}a_{31}\\)</span>、<span class=\"math-inline\">\\(a_{12}a_{21}a_{33}\\)</span>、<span class=\"math-inline\">\\(a_{11}a_{23}a_{32}\\)</span>，都取负号。</p>\n<p>总结一下：<strong>三阶行列式的六项和正负号是由消元推导出来的；数逆序对数和画对角线只是记住它的快捷方法，不是符号的来源。</strong> 下一节学了“全排列和逆序数”，会把这里的记忆办法总结成统一规则，并说明为什么这个规则可以推广到任意阶。</p>\n<h3 class=\"md-h3\">3. 例题 1：完整计算一个三阶行列式</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n1 &amp; 2 &amp; 3\\\\\n4 &amp; 5 &amp; 6\\\\\n7 &amp; 8 &amp; 9\n\\end{vmatrix}.\n$$</div>\n<p><strong>先算正号的三项：</strong></p>\n<ul><li><span class=\"math-inline\">\\(a_{11}a_{22}a_{33}=1\\times5\\times9=45\\)</span>；</li><li><span class=\"math-inline\">\\(a_{12}a_{23}a_{31}=2\\times6\\times7=84\\)</span>；</li><li><span class=\"math-inline\">\\(a_{13}a_{21}a_{32}=3\\times4\\times8=96\\)</span>。</li></ul>\n<p>正项之和：</p>\n<div class=\"math-display\">$$\n45+84+96=225.\n$$</div>\n<p><strong>再算负号的三项：</strong></p>\n<ul><li><span class=\"math-inline\">\\(a_{13}a_{22}a_{31}=3\\times5\\times7=105\\)</span>；</li><li><span class=\"math-inline\">\\(a_{12}a_{21}a_{33}=2\\times4\\times9=72\\)</span>；</li><li><span class=\"math-inline\">\\(a_{11}a_{23}a_{32}=1\\times6\\times8=48\\)</span>。</li></ul>\n<p>负项之和：</p>\n<div class=\"math-display\">$$\n105+72+48=225.\n$$</div>\n<p><strong>最后相减：</strong></p>\n<div class=\"math-display\">$$\nD=225-225=0.\n$$</div>\n<p>所以这个行列式的值是 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p>观察这个数表：三行分别是 <span class=\"math-inline\">\\(1,2,3\\)</span>、<span class=\"math-inline\">\\(4,5,6\\)</span>、<span class=\"math-inline\">\\(7,8,9\\)</span>，每一行都比上一行大 <span class=\"math-inline\">\\(3\\)</span>，第一行和第三行相加正好是第二行的两倍。后面学行列式的性质时会知道，这种“行之间成比例”的行列式一定等于 <span class=\"math-inline\">\\(0\\)</span>，可以一眼看出来，不用展开六项。</p>\n<h3 class=\"md-h3\">4. 例题 2：结果不为零的三阶行列式</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n2 &amp; 1 &amp; 3\\\\\n0 &amp; -1 &amp; 2\\\\\n1 &amp; 4 &amp; 1\n\\end{vmatrix}.\n$$</div>\n<p><strong>正号项：</strong></p>\n<div class=\"math-display\">$$\n\\begin{aligned}\na_{11}a_{22}a_{33}&amp;=2\\times(-1)\\times1=-2,\\\\\na_{12}a_{23}a_{31}&amp;=1\\times2\\times1=2,\\\\\na_{13}a_{21}a_{32}&amp;=3\\times0\\times4=0.\n\\end{aligned}\n$$</div>\n<p>正项之和：<span class=\"math-inline\">\\(-2+2+0=0\\)</span>。</p>\n<p><strong>负号项：</strong></p>\n<div class=\"math-display\">$$\n\\begin{aligned}\na_{13}a_{22}a_{31}&amp;=3\\times(-1)\\times1=-3,\\\\\na_{12}a_{21}a_{33}&amp;=1\\times0\\times1=0,\\\\\na_{11}a_{23}a_{32}&amp;=2\\times2\\times4=16.\n\\end{aligned}\n$$</div>\n<p>负项之和：<span class=\"math-inline\">\\(-3+0+16=13\\)</span>。</p>\n<p><strong>所以</strong></p>\n<div class=\"math-display\">$$\nD=0-13=-13.\n$$</div>\n<p>做这种题时，先按固定顺序把三项正、三项负列出来，再代数字，最不容易漏项或搞错符号。含有 <span class=\"math-inline\">\\(0\\)</span> 的项可以直接写 <span class=\"math-inline\">\\(0\\)</span>，能省一点时间。</p>\n<h3 class=\"md-h3\">5. 为什么不能把对角线法则用到四阶</h3>\n<p>二阶有 <span class=\"math-inline\">\\(2!=2\\)</span> 项，三阶有 <span class=\"math-inline\">\\(3!=6\\)</span> 项。到了四阶，展开后一共有 <span class=\"math-inline\">\\(4!=24\\)</span> 项，而不是“对角线方向”画出来的 <span class=\"math-inline\">\\(8\\)</span> 项。</p>\n<p>如果硬按照“主对角线方向取正、副对角线方向取负”去算四阶，会漏掉很多项，结果一定是错的。所以：</p>\n<ul><li><strong>二阶、三阶</strong>：可以直接用对角线法则；</li><li><strong>四阶及以上</strong>：必须用下一节的 <span class=\"math-inline\">\\(n\\)</span> 阶行列式定义，或者后面学的性质、按行展开来算。</li></ul>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>行列式是一个<strong>数</strong>，不是一张表；矩阵才是一个数表。不要把行列式和矩阵混为一谈。</li><li>二阶行列式是 <span class=\"math-inline\">\\(a_{11}a_{22}-a_{12}a_{21}\\)</span>，中间是<strong>减号</strong>，不要写成加号。</li><li>三阶行列式六项都要取到，而且每项必须来自不同行、不同列。不要只算主对角线三项。</li><li><span class=\"math-inline\">\\(D_1,D_2\\)</span> 是替换<strong>列</strong>：<span class=\"math-inline\">\\(D_1\\)</span> 换第一列，<span class=\"math-inline\">\\(D_2\\)</span> 换第二列，其他列保持不动。很多同学会误把行换掉。</li><li>用克拉默法则之前一定先检查 <span class=\"math-inline\">\\(D\\ne0\\)</span>；<span class=\"math-inline\">\\(D=0\\)</span> 时不能直接除。</li><li>对角线法则只适用于二阶、三阶。四阶及以上使用它一定出错。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>二阶行列式：</li></ul>\n<div class=\"math-display\">$$\n  \\begin{vmatrix}a_{11}&amp;a_{12}\\\\a_{21}&amp;a_{22}\\end{vmatrix}\n  =a_{11}a_{22}-a_{12}a_{21}.\n  $$</div>\n<ul><li>二元方程组在 <span class=\"math-inline\">\\(D\\ne0\\)</span> 时有唯一解 <span class=\"math-inline\">\\(x_1=D_1/D,\\ x_2=D_2/D\\)</span>，其中 <span class=\"math-inline\">\\(D_1,D_2\\)</span> 是把相应列换成常数项得到的行列式。</li><li>三阶行列式用对角线法则：主对角线方向三项取正，副对角线方向三项取负。</li><li>四阶及以上不能使用对角线法则，需要下一节的排列和逆序数来定义 <span class=\"math-inline\">\\(n\\)</span> 阶行列式。</li></ul>",
          "questions": [
            {
              "id": "ch01-s1-kp1-01",
              "chapter": 1,
              "section": 1,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "二阶行列式 $\\begin{vmatrix} 2 & 3 \\\\ 1 & -1 \\end{vmatrix}$ 的值为（ ）。",
              "options": [
                "$-5$",
                "$5$",
                "$-1$",
                "$1$"
              ],
              "answer": [
                0
              ],
              "explanation": "二阶行列式 $a_{11}a_{22}-a_{12}a_{21}=2\\times(-1)-3\\times1=-5$。"
            },
            {
              "id": "ch01-s1-kp1-02",
              "chapter": 1,
              "section": 1,
              "kp": 1,
              "type": "fill",
              "difficulty": 2,
              "stem": "用行列式解方程组 $\\begin{cases} x+2y=5,\\\\ 3x+4y=11, \\end{cases}$ 得 $x=$ ____。",
              "answer": [
                "1"
              ],
              "explanation": "系数行列式 $D=1\\times4-2\\times3=-2$，$D_1=5\\times4-2\\times11=-2$，故 $x=D_1/D=1$。"
            },
            {
              "id": "ch01-s1-kp2-01",
              "chapter": 1,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "三阶行列式展开式中，下列各项带正号的是（ ）。",
              "options": [
                "$a_{11}a_{22}a_{33}$",
                "$a_{13}a_{22}a_{31}$",
                "$a_{12}a_{21}a_{33}$",
                "$a_{11}a_{23}a_{32}$"
              ],
              "answer": [
                0
              ],
              "explanation": "对角线法则中主对角线方向三项取正：$a_{11}a_{22}a_{33}$、$a_{12}a_{23}a_{31}$、$a_{13}a_{21}a_{32}$；副对角线方向三项取负。"
            },
            {
              "id": "ch01-s1-kp2-02",
              "chapter": 1,
              "section": 1,
              "kp": 2,
              "type": "fill",
              "difficulty": 1,
              "stem": "三阶行列式 $\\begin{vmatrix}2&0&1\\\\0&3&0\\\\1&0&2\\end{vmatrix}=$ ____。",
              "answer": [
                "9"
              ],
              "explanation": "用对角线法则：正号项 $a_{11}a_{22}a_{33}=2\\times3\\times2=12$，其余正号项为 $0$；负号项 $a_{13}a_{22}a_{31}=1\\times3\\times1=3$，其余负号项为 $0$。故行列式为 $12-3=9$。"
            }
          ],
          "source": "content/ch01/s01.md"
        },
        {
          "id": "ch01-s2",
          "num": 2,
          "title": "全排列和对换",
          "pages": "p.4–5",
          "hours": 1,
          "kps": [
            {
              "idx": 1,
              "title": "排列与逆序数",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "对换与奇偶性",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">1.2 全排列和对换</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解什么是全排列，知道 <span class=\"math-inline\">\\(n\\)</span> 个元素共有 <span class=\"math-inline\">\\(n!\\)</span> 个排列</li><li>理解逆序、逆序数、奇排列、偶排列，并会计算一个排列的逆序数</li><li>理解“对换改变排列的奇偶性”这一结论及其在 <span class=\"math-inline\">\\(n\\)</span> 阶行列式定义中的作用</li><li>不要把这一节当成纯记忆内容：它是为下一节定义 <span class=\"math-inline\">\\(n\\)</span> 阶行列式的符号准备的</li></ul>\n<h2 class=\"md-h2\">为什么要学排列和对换</h2>\n<p>在上一节中，三阶行列式有六项，三项正、三项负。六这个数字正好是 <span class=\"math-inline\">\\(3!=6\\)</span>，也就是 <span class=\"math-inline\">\\(1,2,3\\)</span> 三个数字的排列总数。</p>\n<p>你可能会发现，每一项都是“从第 1、2、3 行各取一个数，并且列号不重复”。列号的选取顺序其实就是 <span class=\"math-inline\">\\(1,2,3\\)</span> 的一个排列。例如：</p>\n<ul><li><span class=\"math-inline\">\\(a_{11}a_{22}a_{33}\\)</span> 的列号是 <span class=\"math-inline\">\\(1,2,3\\)</span>；</li><li><span class=\"math-inline\">\\(a_{12}a_{23}a_{31}\\)</span> 的列号是 <span class=\"math-inline\">\\(2,3,1\\)</span>；</li><li><span class=\"math-inline\">\\(a_{13}a_{21}a_{32}\\)</span> 的列号是 <span class=\"math-inline\">\\(3,1,2\\)</span>；</li><li><span class=\"math-inline\">\\(a_{13}a_{22}a_{31}\\)</span> 的列号是 <span class=\"math-inline\">\\(3,2,1\\)</span>；</li><li><span class=\"math-inline\">\\(a_{12}a_{21}a_{33}\\)</span> 的列号是 <span class=\"math-inline\">\\(2,1,3\\)</span>；</li><li><span class=\"math-inline\">\\(a_{11}a_{23}a_{32}\\)</span> 的列号是 <span class=\"math-inline\">\\(1,3,2\\)</span>。</li></ul>\n<p>那么，凭什么前三个取正号、后三个取负号？这一节就要用一个统一的量——<strong>逆序数</strong>——来描述这种正负规律。学会以后，四阶、五阶乃至 <span class=\"math-inline\">\\(n\\)</span> 阶行列式的定义都能用同一个式子写出来。</p>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>排列与逆序数</h2>\n<h3 class=\"md-h3\">1. 全排列</h3>\n<p>把 <span class=\"math-inline\">\\(n\\)</span> 个不同的元素按照某种顺序排成一列，叫做这 <span class=\"math-inline\">\\(n\\)</span> 个元素的一个<strong>全排列</strong>，简称<strong>排列</strong>。</p>\n<p>例如，用 <span class=\"math-inline\">\\(1,2,3\\)</span> 三个数可以排成：</p>\n<div class=\"math-display\">$$\n123,\\ 132,\\ 213,\\ 231,\\ 312,\\ 321,\n$$</div>\n<p>一共 <span class=\"math-inline\">\\(6\\)</span> 个排列。用 <span class=\"math-inline\">\\(1,2,3,4\\)</span> 四个数可以排成 <span class=\"math-inline\">\\(24\\)</span> 个排列。</p>\n<p>一般地，<span class=\"math-inline\">\\(n\\)</span> 个不同元素的全排列共有</p>\n<div class=\"math-display\">$$\nn!=n(n-1)(n-2)\\cdots 3\\cdot2\\cdot1\n$$</div>\n<p>个。</p>\n<p><strong>为什么是 <span class=\"math-inline\">\\(n!\\)</span> 个？</strong> 可以这样想：排第一个位置有 <span class=\"math-inline\">\\(n\\)</span> 种选择；排第二个位置时，已经用掉一个数，还剩 <span class=\"math-inline\">\\(n-1\\)</span> 种选择；排第三个位置还剩 <span class=\"math-inline\">\\(n-2\\)</span> 种选择……依此类推，最后一个位置只剩 <span class=\"math-inline\">\\(1\\)</span> 种选择。按乘法原理，共有</p>\n<div class=\"math-display\">$$\nn\\times(n-1)\\times\\cdots\\times2\\times1=n!\n$$</div>\n<p>种排法。</p>\n<h3 class=\"md-h3\">2. 标准次序与逆序</h3>\n<p>我们通常以自然顺序</p>\n<div class=\"math-display\">$$\n1,2,3,\\dots,n\n$$</div>\n<p>作为<strong>标准次序</strong>，也就是从小到大的顺序。</p>\n<p>在一个排列 <span class=\"math-inline\">\\(p_1p_2\\cdots p_n\\)</span> 中，如果有一个较大的数排在较小的数前面，就称这两个数构成一个<strong>逆序</strong>。</p>\n<p>例如，在排列 <span class=\"math-inline\">\\(312\\)</span> 中：</p>\n<ul><li><span class=\"math-inline\">\\(3\\)</span> 在 <span class=\"math-inline\">\\(1\\)</span> 前面，且 <span class=\"math-inline\">\\(3&gt;1\\)</span>，所以 <span class=\"math-inline\">\\((3,1)\\)</span> 是一个逆序；</li><li><span class=\"math-inline\">\\(3\\)</span> 在 <span class=\"math-inline\">\\(2\\)</span> 前面，且 <span class=\"math-inline\">\\(3&gt;2\\)</span>，所以 <span class=\"math-inline\">\\((3,2)\\)</span> 是一个逆序；</li><li><span class=\"math-inline\">\\(1\\)</span> 在 <span class=\"math-inline\">\\(2\\)</span> 前面，且 <span class=\"math-inline\">\\(1&lt;2\\)</span>，不是逆序。</li></ul>\n<p>所以排列 <span class=\"math-inline\">\\(312\\)</span> 有 <span class=\"math-inline\">\\(2\\)</span> 个逆序。</p>\n<p>再注意：逆序是“数对”之间的关系，只关心两个数的<strong>前后位置</strong>和<strong>大小关系</strong>，和它们之间隔了几个数没有关系。</p>\n<h3 class=\"md-h3\">3. 逆序数</h3>\n<p>一个排列中所有逆序的总数，叫做这个排列的<strong>逆序数</strong>，记作</p>\n<div class=\"math-display\">$$\nt(p_1p_2\\cdots p_n).\n$$</div>\n<p>读作“排列 <span class=\"math-inline\">\\(p_1p_2\\cdots p_n\\)</span> 的逆序数”。</p>\n<p>根据逆序数是奇数还是偶数，我们把排列分成两类：</p>\n<ul><li>逆序数是奇数的排列，称为<strong>奇排列</strong>；</li><li>逆序数是偶数的排列，称为<strong>偶排列</strong>。</li></ul>\n<p>上面的 <span class=\"math-inline\">\\(312\\)</span> 有两个逆序，逆序数为 <span class=\"math-inline\">\\(2\\)</span>，所以 <span class=\"math-inline\">\\(312\\)</span> 是偶排列。</p>\n<h3 class=\"md-h3\">4. 怎么系统地数逆序数</h3>\n<p>如果看到一对一对去数，很容易漏掉或重复。推荐用下面的方法：</p>\n<blockquote><p>从左到右依次看每一个数，数一数在它<strong>前面</strong>、且比它<strong>大</strong>的数有几个，记作 <span class=\"math-inline\">\\(t_i\\)</span>，最后把它们加起来。</p></blockquote>\n<p>为什么这样不会重复？因为每一对逆序 <span class=\"math-inline\">\\((p_j,p_i)\\)</span>（其中 <span class=\"math-inline\">\\(j&lt;i\\)</span>，即较大的数在前面）会在数到 <span class=\"math-inline\">\\(p_i\\)</span> 时被算一次，数到 <span class=\"math-inline\">\\(p_j\\)</span> 时不会算它，所以每对逆序恰好算一次。</p>\n<p>形式化一点，如果排列为 <span class=\"math-inline\">\\(p_1p_2\\cdots p_n\\)</span>，记 <span class=\"math-inline\">\\(t_i\\)</span> 为排在 <span class=\"math-inline\">\\(p_i\\)</span> 前面且比 <span class=\"math-inline\">\\(p_i\\)</span> 大的数的个数，则</p>\n<div class=\"math-display\">$$\nt(p_1p_2\\cdots p_n)=t_1+t_2+\\cdots+t_n.\n$$</div>\n<h3 class=\"md-h3\">5. 例题 1：求 <span class=\"math-inline\">\\(32514\\)</span> 的逆序数</h3>\n<p>排列为</p>\n<div class=\"math-display\">$$\n3,\\ 2,\\ 5,\\ 1,\\ 4.\n$$</div>\n<p>从左到右逐个数：</p>\n<ol><li>看 <span class=\"math-inline\">\\(3\\)</span>：它前面没有数，比它大的有 <span class=\"math-inline\">\\(0\\)</span> 个，所以 <span class=\"math-inline\">\\(t_1=0\\)</span>；</li><li>看 <span class=\"math-inline\">\\(2\\)</span>：它前面的数是 <span class=\"math-inline\">\\(3\\)</span>，<span class=\"math-inline\">\\(3&gt;2\\)</span>，有 <span class=\"math-inline\">\\(1\\)</span> 个，所以 <span class=\"math-inline\">\\(t_2=1\\)</span>；</li><li>看 <span class=\"math-inline\">\\(5\\)</span>：它前面是 <span class=\"math-inline\">\\(3,2\\)</span>，都比 <span class=\"math-inline\">\\(5\\)</span> 小，有 <span class=\"math-inline\">\\(0\\)</span> 个，所以 <span class=\"math-inline\">\\(t_3=0\\)</span>；</li><li>看 <span class=\"math-inline\">\\(1\\)</span>：它前面是 <span class=\"math-inline\">\\(3,2,5\\)</span>，<span class=\"math-inline\">\\(3,2,5\\)</span> 都大于 <span class=\"math-inline\">\\(1\\)</span>，有 <span class=\"math-inline\">\\(3\\)</span> 个，所以 <span class=\"math-inline\">\\(t_4=3\\)</span>；</li><li>看 <span class=\"math-inline\">\\(4\\)</span>：它前面是 <span class=\"math-inline\">\\(3,2,5,1\\)</span>，其中大于 <span class=\"math-inline\">\\(4\\)</span> 的只有 <span class=\"math-inline\">\\(5\\)</span>，有 <span class=\"math-inline\">\\(1\\)</span> 个，所以 <span class=\"math-inline\">\\(t_5=1\\)</span>。</li></ol>\n<p>所以</p>\n<div class=\"math-display\">$$\nt(32514)=0+1+0+3+1=5.\n$$</div>\n<p><span class=\"math-inline\">\\(5\\)</span> 是奇数，因此 <span class=\"math-inline\">\\(32514\\)</span> 是<strong>奇排列</strong>。</p>\n<p>也可以把逆序列出来核对：</p>\n<div class=\"math-display\">$$\n(3,2),\\ (3,1),\\ (2,1),\\ (5,1),\\ (5,4),\n$$</div>\n<p>正好 <span class=\"math-inline\">\\(5\\)</span> 对。</p>\n<h3 class=\"md-h3\">6. 例题 2：求 <span class=\"math-inline\">\\(45132\\)</span> 的逆序数</h3>\n<p>排列为</p>\n<div class=\"math-display\">$$\n4,\\ 5,\\ 1,\\ 3,\\ 2.\n$$</div>\n<p>逐个统计前面的较大数：</p>\n<ul><li><span class=\"math-inline\">\\(4\\)</span>：前面没有，<span class=\"math-inline\">\\(0\\)</span> 个；</li><li><span class=\"math-inline\">\\(5\\)</span>：前面的 <span class=\"math-inline\">\\(4&lt;5\\)</span>，<span class=\"math-inline\">\\(0\\)</span> 个；</li><li><span class=\"math-inline\">\\(1\\)</span>：前面 <span class=\"math-inline\">\\(4,5\\)</span> 都大于 <span class=\"math-inline\">\\(1\\)</span>，<span class=\"math-inline\">\\(2\\)</span> 个；</li><li><span class=\"math-inline\">\\(3\\)</span>：前面 <span class=\"math-inline\">\\(4,5\\)</span> 大于 <span class=\"math-inline\">\\(3\\)</span>，<span class=\"math-inline\">\\(1&lt;3\\)</span>，所以 <span class=\"math-inline\">\\(2\\)</span> 个；</li><li><span class=\"math-inline\">\\(2\\)</span>：前面 <span class=\"math-inline\">\\(4,5,3\\)</span> 大于 <span class=\"math-inline\">\\(2\\)</span>，<span class=\"math-inline\">\\(1&lt;2\\)</span>，所以 <span class=\"math-inline\">\\(3\\)</span> 个。</li></ul>\n<p>因此</p>\n<div class=\"math-display\">$$\nt(45132)=0+0+2+2+3=7.\n$$</div>\n<p><span class=\"math-inline\">\\(7\\)</span> 是奇数，所以 <span class=\"math-inline\">\\(45132\\)</span> 是奇排列。</p>\n<h3 class=\"md-h3\">7. 另一种数法：固定每个数，数它后面有多少个比它小的数</h3>\n<p>除了“数前面比它大的数”，也可以“从左到右数每个数后面比它小的数”，结果一样。比如对 <span class=\"math-inline\">\\(45132\\)</span>：</p>\n<ul><li><span class=\"math-inline\">\\(4\\)</span> 后面比它小的有 <span class=\"math-inline\">\\(1,3,2\\)</span>，共 <span class=\"math-inline\">\\(3\\)</span> 个；</li><li><span class=\"math-inline\">\\(5\\)</span> 后面比它小的有 <span class=\"math-inline\">\\(1,3,2\\)</span>，共 <span class=\"math-inline\">\\(3\\)</span> 个；</li><li><span class=\"math-inline\">\\(1\\)</span> 后面比它小的没有，<span class=\"math-inline\">\\(0\\)</span> 个；</li><li><span class=\"math-inline\">\\(3\\)</span> 后面比它小的有 <span class=\"math-inline\">\\(2\\)</span>，共 <span class=\"math-inline\">\\(1\\)</span> 个；</li><li><span class=\"math-inline\">\\(2\\)</span> 后面没有，<span class=\"math-inline\">\\(0\\)</span> 个。</li></ul>\n<p>总数 <span class=\"math-inline\">\\(3+3+0+1+0=7\\)</span>，和上面一致。</p>\n<p>两种方法都正确，挑一种顺手的一直用，考试时不要一会儿换一种，容易乱。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>对换与奇偶性</h2>\n<h3 class=\"md-h3\">1. 对换的定义</h3>\n<p>在一个排列中，把任意两个元素的位置互换，其余元素保持不动，这种变换叫做一次<strong>对换</strong>。</p>\n<p>如果交换的是两个<strong>相邻</strong>位置的元素，就叫做<strong>相邻对换</strong>。</p>\n<p>例如在排列 <span class=\"math-inline\">\\(1234\\)</span> 中：</p>\n<ul><li>把 <span class=\"math-inline\">\\(2\\)</span> 和 <span class=\"math-inline\">\\(4\\)</span> 交换，得到 <span class=\"math-inline\">\\(1432\\)</span>，这是一次一般对换；</li><li>把 <span class=\"math-inline\">\\(1\\)</span> 和 <span class=\"math-inline\">\\(2\\)</span> 交换，得到 <span class=\"math-inline\">\\(2134\\)</span>，这是一次相邻对换。</li></ul>\n<h3 class=\"md-h3\">2. 定理：对换改变排列的奇偶性</h3>\n<p><strong>定理</strong>：一个排列中的任意两个元素对换一次，排列的奇偶性一定改变。也就是说，奇排列变成偶排列，偶排列变成奇排列。</p>\n<p>这个定理分两步证明：先看相邻对换，再看一般对换。</p>\n<h4 class=\"md-h4\">第一步：相邻对换</h4>\n<p>设排列中相邻的两个数为 <span class=\"math-inline\">\\(a,b\\)</span>，交换它们得到排列。记原排列为</p>\n<div class=\"math-display\">$$\n\\cdots\\ a\\ b\\ \\cdots\n$$</div>\n<p>交换后变成</p>\n<div class=\"math-display\">$$\n\\cdots\\ b\\ a\\ \\cdots\n$$</div>\n<p>变化前后，其他数的位置都没有动。</p>\n<p>考虑任意一对数是否构成逆序：</p>\n<ul><li>如果这一对数是 <span class=\"math-inline\">\\(a,b\\)</span> 本身：它们的前后顺序反了，原来若 <span class=\"math-inline\">\\(a&lt;b\\)</span> 则不是逆序，交换后 <span class=\"math-inline\">\\(b,a\\)</span> 中 <span class=\"math-inline\">\\(b&gt;a\\)</span> 就是逆序；原来若是逆序，交换后就变成不是逆序。所以这对数的逆序贡献变化了 <span class=\"math-inline\">\\(1\\)</span>。</li><li>如果这一对数中只有一个是 <span class=\"math-inline\">\\(a\\)</span> 或 <span class=\"math-inline\">\\(b\\)</span>，另一个是其他位置的数：那个其他数要么在 <span class=\"math-inline\">\\(a,b\\)</span> 的前面，要么在 <span class=\"math-inline\">\\(a,b\\)</span> 的后面，交换 <span class=\"math-inline\">\\(a,b\\)</span> 不会改变它与 <span class=\"math-inline\">\\(a\\)</span>（或 <span class=\"math-inline\">\\(b\\)</span>）的前后顺序，所以逆序关系不变。</li><li>如果这一对数既不是 <span class=\"math-inline\">\\(a\\)</span> 也不是 <span class=\"math-inline\">\\(b\\)</span>：完全没动，更不会变。</li></ul>\n<p>因此，相邻对换后，总逆序数要么增加 <span class=\"math-inline\">\\(1\\)</span>，要么减少 <span class=\"math-inline\">\\(1\\)</span>，一定是改变了奇偶性。</p>\n<h4 class=\"md-h4\">第二步：一般对换</h4>\n<p>现在交换任意两个位置 <span class=\"math-inline\">\\(i,j\\)</span>（设 <span class=\"math-inline\">\\(i&lt;j\\)</span>）上的元素。我们不用直接数所有逆序，而是把这次交换拆成若干次相邻对换。</p>\n<p>假设排列为</p>\n<div class=\"math-display\">$$\n\\cdots,\\ a,\\ \\underbrace{m_1,m_2,\\dots,m_k}_{\\text{中间的数}},\\ b,\\ \\cdots\n$$</div>\n<p>我们要交换 <span class=\"math-inline\">\\(a\\)</span> 和 <span class=\"math-inline\">\\(b\\)</span>。</p>\n<p>可以这样做：</p>\n<ol><li>把 <span class=\"math-inline\">\\(a\\)</span> 依次和右边的数做相邻交换，一直移到 <span class=\"math-inline\">\\(b\\)</span> 原来的位置。因为中间有 <span class=\"math-inline\">\\(k\\)</span> 个数，<span class=\"math-inline\">\\(a\\)</span> 还要跨过 <span class=\"math-inline\">\\(b\\)</span> 一次，所以共需要 <span class=\"math-inline\">\\(k+1\\)</span> 次相邻对换。做完后，<span class=\"math-inline\">\\(b\\)</span> 向左移动了一个位置，变成</li></ol>\n<div class=\"math-display\">$$\n   \\cdots,\\ m_1,\\dots,m_k,\\ b,\\ a,\\ \\cdots\n   $$</div>\n<ol><li>再把 <span class=\"math-inline\">\\(b\\)</span> 依次和左边的 <span class=\"math-inline\">\\(m_k,\\dots,m_1\\)</span> 做相邻对换，移到 <span class=\"math-inline\">\\(a\\)</span> 原来的位置，需要 <span class=\"math-inline\">\\(k\\)</span> 次相邻对换。</li></ol>\n<p>总共用了</p>\n<div class=\"math-display\">$$\n(k+1)+k=2k+1\n$$</div>\n<p>次相邻对换，这是一个<strong>奇数</strong>。</p>\n<p>每一次相邻对换都改变一次奇偶性，奇数次的相邻对换总共改变奇数次奇偶性，所以最终排列与原排列的奇偶性相反。这就证明了一般对换也改变奇偶性。</p>\n<h3 class=\"md-h3\">3. 一个常用的推论</h3>\n<p>对排列做一次对换，奇偶性改变。因此：</p>\n<ul><li>要把一个奇排列变成标准排列 <span class=\"math-inline\">\\(12\\cdots n\\)</span>（它是偶排列，逆序数为 <span class=\"math-inline\">\\(0\\)</span>），需要对换奇数次；</li><li>要把一个偶排列变成标准排列，需要对换偶数次。</li></ul>\n<p>注意这里说的是<strong>任何</strong>对换方案的总次数都与逆序数同奇偶，并不是说只能用逆序数次。例如一个偶排列可能用 <span class=\"math-inline\">\\(2\\)</span> 次、<span class=\"math-inline\">\\(4\\)</span> 次、<span class=\"math-inline\">\\(6\\)</span> 次……都可以，但次数一定是偶数。</p>\n<h3 class=\"md-h3\">4. 例题：<span class=\"math-inline\">\\(2143\\)</span> 的奇偶性与对换次数</h3>\n<p>排列 <span class=\"math-inline\">\\(2143\\)</span>。</p>\n<p><strong>先算逆序数：</strong></p>\n<ul><li><span class=\"math-inline\">\\(2\\)</span>：前面没有比它大的，<span class=\"math-inline\">\\(0\\)</span> 个；</li><li><span class=\"math-inline\">\\(1\\)</span>：前面 <span class=\"math-inline\">\\(2&gt;1\\)</span>，<span class=\"math-inline\">\\(1\\)</span> 个；</li><li><span class=\"math-inline\">\\(4\\)</span>：前面 <span class=\"math-inline\">\\(2,1\\)</span> 都比 <span class=\"math-inline\">\\(4\\)</span> 小，<span class=\"math-inline\">\\(0\\)</span> 个；</li><li><span class=\"math-inline\">\\(3\\)</span>：前面 <span class=\"math-inline\">\\(4&gt;3\\)</span>，<span class=\"math-inline\">\\(1\\)</span> 个。</li></ul>\n<p>所以</p>\n<div class=\"math-display\">$$\nt(2143)=0+1+0+1=2,\n$$</div>\n<p>是偶排列。</p>\n<p><strong>再看对换方案：</strong></p>\n<p>可以作相邻对换：</p>\n<div class=\"math-display\">$$\n2143\\ \\xrightarrow{\\text{交换 }2,1}\\ 1243\n\\ \\xrightarrow{\\text{交换 }4,3}\\ 1234.\n$$</div>\n<p>共 <span class=\"math-inline\">\\(2\\)</span> 次，是偶数次，符合推论。</p>\n<p>如果采用别的方案，比如交换位置 <span class=\"math-inline\">\\(1\\)</span> 和 <span class=\"math-inline\">\\(4\\)</span>（<span class=\"math-inline\">\\(2\\)</span> 与 <span class=\"math-inline\">\\(3\\)</span>）：</p>\n<div class=\"math-display\">$$\n2143\\to3142.\n$$</div>\n<p>现在再想办法变回 <span class=\"math-inline\">\\(1234\\)</span>。无论怎么走，总次数一定是偶数次；不可能用奇数次对换把 <span class=\"math-inline\">\\(2143\\)</span> 变回标准排列。</p>\n<h3 class=\"md-h3\">5. 这一节和下一节的关系</h3>\n<p>前面已经看到，三阶行列式的六项对应 <span class=\"math-inline\">\\(1,2,3\\)</span> 的六个排列。现在用逆序数来写符号：</p>\n<div class=\"table-wrap\"><table><thead><tr><th>列标排列</th><th>逆序数</th><th>奇偶性</th><th>对应项符号</th></tr></thead><tbody><tr><td><span class=\"math-inline\">\\(123\\)</span></td><td><span class=\"math-inline\">\\(0\\)</span></td><td>偶</td><td><span class=\"math-inline\">\\(+\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(231\\)</span></td><td><span class=\"math-inline\">\\(2\\)</span></td><td>偶</td><td><span class=\"math-inline\">\\(+\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(312\\)</span></td><td><span class=\"math-inline\">\\(2\\)</span></td><td>偶</td><td><span class=\"math-inline\">\\(+\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(321\\)</span></td><td><span class=\"math-inline\">\\(3\\)</span></td><td>奇</td><td><span class=\"math-inline\">\\(-\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(213\\)</span></td><td><span class=\"math-inline\">\\(1\\)</span></td><td>奇</td><td><span class=\"math-inline\">\\(-\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(132\\)</span></td><td><span class=\"math-inline\">\\(1\\)</span></td><td>奇</td><td><span class=\"math-inline\">\\(-\\)</span></td></tr></tbody></table></div>\n<p>恰好是上一节对角线法则中的“三正三负”。</p>\n<p>因此，三阶行列式可以写成</p>\n<div class=\"math-display\">$$\n\\sum_{p_1p_2p_3}(-1)^{t(p_1p_2p_3)}a_{1p_1}a_{2p_2}a_{3p_3},\n$$</div>\n<p>其中 <span class=\"math-inline\">\\((p_1p_2p_3)\\)</span> 遍历 <span class=\"math-inline\">\\(123\\)</span> 的所有六个排列。下一节就会把这个式子直接推广到 <span class=\"math-inline\">\\(n\\)</span> 阶行列式。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>逆序数只统计“前面的大数 + 后面的小数”这种数对，不要统计“前面小数 + 后面大数”。</li><li>统计时按固定方向（例如从左到右，对每个数数它前面有几个比它大），不要重复计算同一对数。</li><li>逆序数是<strong>数量</strong>，不是排列本身；奇偶性看总数是奇数还是偶数。</li><li>对换一次一定改变奇偶性，不管交换的是相邻元素还是不相邻元素。</li><li>标准排列 <span class=\"math-inline\">\\(12\\cdots n\\)</span> 的逆序数是 <span class=\"math-inline\">\\(0\\)</span>，是偶排列。</li><li><span class=\"math-inline\">\\(0\\)</span> 是偶数，所以没有逆序的排列是偶排列。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li><span class=\"math-inline\">\\(n\\)</span> 个不同元素的全排列有 <span class=\"math-inline\">\\(n!\\)</span> 个。</li><li>排列的逆序数 <span class=\"math-inline\">\\(t=\\sum_{i=1}^n t_i\\)</span>，其中 <span class=\"math-inline\">\\(t_i\\)</span> 是排在第 <span class=\"math-inline\">\\(i\\)</span> 位元素前面且比它大的元素个数。</li><li>逆序数为奇数叫奇排列，为偶数叫偶排列。</li><li>一次对换改变排列的奇偶性；相邻对换使逆序数改变 <span class=\"math-inline\">\\(1\\)</span>。</li><li>下一节用 <span class=\"math-inline\">\\((-1)^{t(p_1\\cdots p_n)}\\)</span> 统一表示 <span class=\"math-inline\">\\(n\\)</span> 阶行列式中每一项的符号。</li></ul>",
          "questions": [
            {
              "id": "ch01-s2-kp1-01",
              "chapter": 1,
              "section": 2,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "排列 $4231$ 的逆序数为（ ）。",
              "options": [
                "3",
                "4",
                "5",
                "6"
              ],
              "answer": [
                2
              ],
              "explanation": "各元素前面比它大的个数：$4\\to0$，$2\\to1$（4），$3\\to1$（4），$1\\to3$（4,2,3），合计 $0+1+1+3=5$。"
            },
            {
              "id": "ch01-s2-kp1-02",
              "chapter": 1,
              "section": 2,
              "kp": 1,
              "type": "fill",
              "difficulty": 1,
              "stem": "排列 $2413$ 的逆序数为 ____。",
              "answer": [
                "3"
              ],
              "explanation": "$2$ 前没有比它大的数；$4$ 前没有；$1$ 前有 $2,4$ 共 2 个；$3$ 前有 $4$ 共 1 个，合计 $0+0+2+1=3$。"
            },
            {
              "id": "ch01-s2-kp2-01",
              "chapter": 1,
              "section": 2,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "在一个排列中，对换任意两个元素的位置后，该排列的奇偶性（ ）。",
              "options": [
                "一定改变",
                "一定不变",
                "只有相邻对换才改变",
                "取决于被对换元素的大小"
              ],
              "answer": [
                0
              ],
              "explanation": "定理：任意两个元素对换都会改变排列的奇偶性；一般对换可分解为奇数次相邻对换。"
            },
            {
              "id": "ch01-s2-kp2-02",
              "chapter": 1,
              "section": 2,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "关于排列与对换，下列说法正确的是（ ）。",
              "options": [
                "奇排列变成标准排列所需的对换次数为奇数",
                "偶排列变成标准排列所需的对换次数为奇数",
                "任意排列变成标准排列所需的对换次数都相同",
                "对换两个元素可能不改变排列的奇偶性"
              ],
              "answer": [
                0
              ],
              "explanation": "每次对换改变一次奇偶性，标准排列是偶排列，因此奇排列需奇数次对换，偶排列需偶数次对换。"
            }
          ],
          "source": "content/ch01/s02.md"
        },
        {
          "id": "ch01-s3",
          "num": 3,
          "title": "n 阶行列式的定义",
          "pages": "p.5–7",
          "hours": 1.5,
          "kps": [
            {
              "idx": 1,
              "title": "n 阶行列式的定义",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "特殊行列式",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">1.3 n 阶行列式的定义</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>能看懂并写出 <span class=\"math-inline\">\\(n\\)</span> 阶行列式的排列求和定义</li><li>知道定义式里为什么有 <span class=\"math-inline\">\\(n!\\)</span> 项、每一项的符号怎么确定</li><li>会判断一个具体项在行列式展开式中的符号</li><li>熟记对角行列式、上（下）三角行列式、副对角行列式的值，并能说明理由</li></ul>\n<h2 class=\"md-h2\">这一节在做什么</h2>\n<p>前两节已经完成了两件事：</p>\n<ol><li>二阶、三阶行列式可以用“对角线”计算；</li><li>排列的逆序数可以判断一个排列的奇偶性，进而决定符号。</li></ol>\n<p>问题是：四阶行列式有 <span class=\"math-inline\">\\(4!=24\\)</span> 项，不能再靠画对角线。我们需要一个统一的定义，让任意 <span class=\"math-inline\">\\(n\\)</span> 阶行列式都能写出来，而且当 <span class=\"math-inline\">\\(n=2,3\\)</span> 时能退回到前面的结果。</p>\n<p>这一节的定义看起来符号很多，但抓住一句话就行：</p>\n<blockquote><p>每一行取一个数、每一列取一个数，乘起来；把所有这样的取法对应的乘积加起来，符号由列号的排列奇偶性决定。</p></blockquote>\n<p>下面一步步拆开看。</p>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>n 阶行列式的定义</h2>\n<h3 class=\"md-h3\">1. 定义</h3>\n<p>由 <span class=\"math-inline\">\\(n^2\\)</span> 个数排成 <span class=\"math-inline\">\\(n\\)</span> 行 <span class=\"math-inline\">\\(n\\)</span> 列的数表，称</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11} &amp; a_{12} &amp; \\cdots &amp; a_{1n}\\\\\na_{21} &amp; a_{22} &amp; \\cdots &amp; a_{2n}\\\\\n\\vdots &amp; \\vdots &amp; &amp; \\vdots\\\\\na_{n1} &amp; a_{n2} &amp; \\cdots &amp; a_{nn}\n\\end{vmatrix}\n$$</div>\n<p>为 <span class=\"math-inline\">\\(n\\)</span> 阶行列式，它的值定义为</p>\n<div class=\"math-display\">$$\n\\sum_{p_1p_2\\cdots p_n}(-1)^{t(p_1p_2\\cdots p_n)}\na_{1p_1}a_{2p_2}\\cdots a_{np_n}.\n$$</div>\n<p>这个式子的意思是：</p>\n<ol><li><span class=\"math-inline\">\\(p_1p_2\\cdots p_n\\)</span> 遍历 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span> 的所有排列，一共有 <span class=\"math-inline\">\\(n!\\)</span> 个；</li><li>对每个排列，取乘积</li></ol>\n<div class=\"math-display\">$$\n   a_{1p_1}a_{2p_2}\\cdots a_{np_n};\n   $$</div>\n<p>   注意第 <span class=\"math-inline\">\\(1\\)</span> 行取第 <span class=\"math-inline\">\\(p_1\\)</span> 列的元素，第 <span class=\"math-inline\">\\(2\\)</span> 行取第 <span class=\"math-inline\">\\(p_2\\)</span> 列的元素，……，第 <span class=\"math-inline\">\\(n\\)</span> 行取第 <span class=\"math-inline\">\\(p_n\\)</span> 列的元素。因为 <span class=\"math-inline\">\\(p_1,\\dots,p_n\\)</span> 是一个排列，这些列号互不相同，所以每一项都来自<strong>不同行、不同列</strong>；</p>\n<ol><li>这一项的符号是 <span class=\"math-inline\">\\((-1)^{t(p_1p_2\\cdots p_n)}\\)</span>：</li></ol>\n<ul><li>如果排列是偶排列，<span class=\"math-inline\">\\(t\\)</span> 是偶数，<span class=\"math-inline\">\\((-1)^t=1\\)</span>，取正号；</li><li>如果排列是奇排列，<span class=\"math-inline\">\\(t\\)</span> 是奇数，<span class=\"math-inline\">\\((-1)^t=-1\\)</span>，取负号；</li></ul>\n<ol><li>把这 <span class=\"math-inline\">\\(n!\\)</span> 个带符号的乘积全部相加，就是行列式的值。</li></ol>\n<h3 class=\"md-h3\">2. 用 <span class=\"math-inline\">\\(n=2\\)</span> 验证定义</h3>\n<p>当 <span class=\"math-inline\">\\(n=2\\)</span> 时，<span class=\"math-inline\">\\(1,2\\)</span> 的排列只有两个：<span class=\"math-inline\">\\(12\\)</span> 和 <span class=\"math-inline\">\\(21\\)</span>。</p>\n<ul><li>排列 <span class=\"math-inline\">\\(12\\)</span>：<span class=\"math-inline\">\\(t(12)=0\\)</span>，符号为 <span class=\"math-inline\">\\(+\\)</span>，对应项 <span class=\"math-inline\">\\(a_{11}a_{22}\\)</span>；</li><li>排列 <span class=\"math-inline\">\\(21\\)</span>：<span class=\"math-inline\">\\(t(21)=1\\)</span>，符号为 <span class=\"math-inline\">\\(-\\)</span>，对应项 <span class=\"math-inline\">\\(a_{12}a_{21}\\)</span>。</li></ul>\n<p>所以</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}a_{11}&amp;a_{12}\\\\a_{21}&amp;a_{22}\\end{vmatrix}\n=a_{11}a_{22}-a_{12}a_{21},\n$$</div>\n<p>和上一节完全一致。</p>\n<h3 class=\"md-h3\">3. 用 <span class=\"math-inline\">\\(n=3\\)</span> 验证定义</h3>\n<p>当 <span class=\"math-inline\">\\(n=3\\)</span> 时，所有排列、逆序数和对应项如下：</p>\n<div class=\"table-wrap\"><table><thead><tr><th>排列 <span class=\"math-inline\">\\(p_1p_2p_3\\)</span></th><th>逆序数 <span class=\"math-inline\">\\(t\\)</span></th><th>符号</th><th>对应项</th></tr></thead><tbody><tr><td><span class=\"math-inline\">\\(123\\)</span></td><td><span class=\"math-inline\">\\(0\\)</span></td><td><span class=\"math-inline\">\\(+\\)</span></td><td><span class=\"math-inline\">\\(a_{11}a_{22}a_{33}\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(231\\)</span></td><td><span class=\"math-inline\">\\(2\\)</span></td><td><span class=\"math-inline\">\\(+\\)</span></td><td><span class=\"math-inline\">\\(a_{12}a_{23}a_{31}\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(312\\)</span></td><td><span class=\"math-inline\">\\(2\\)</span></td><td><span class=\"math-inline\">\\(+\\)</span></td><td><span class=\"math-inline\">\\(a_{13}a_{21}a_{32}\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(321\\)</span></td><td><span class=\"math-inline\">\\(3\\)</span></td><td><span class=\"math-inline\">\\(-\\)</span></td><td><span class=\"math-inline\">\\(a_{13}a_{22}a_{31}\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(213\\)</span></td><td><span class=\"math-inline\">\\(1\\)</span></td><td><span class=\"math-inline\">\\(-\\)</span></td><td><span class=\"math-inline\">\\(a_{12}a_{21}a_{33}\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(132\\)</span></td><td><span class=\"math-inline\">\\(1\\)</span></td><td><span class=\"math-inline\">\\(-\\)</span></td><td><span class=\"math-inline\">\\(a_{11}a_{23}a_{32}\\)</span></td></tr></tbody></table></div>\n<p>对照上一节的三阶对角线法则，正好就是那六项、三正三负。现在你知道了：对角线法则不是孤立的规定，而是这个定义在 <span class=\"math-inline\">\\(n=3\\)</span> 时的展开。</p>\n<h3 class=\"md-h3\">4. 怎么确定一项的符号</h3>\n<p>题目通常会给出一项，比如 <span class=\"math-inline\">\\(a_{14}a_{23}a_{31}a_{42}\\)</span>，问它在四阶行列式中的符号。步骤是：</p>\n<p><strong>第一步：把行标按 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span> 的顺序排好。</strong></p>\n<p>定义式中的每一项都默认写成</p>\n<div class=\"math-display\">$$\na_{1p_1}a_{2p_2}\\cdots a_{np_n}\n$$</div>\n<p>的顺序，也就是行标是 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span>，列标构成一个排列。</p>\n<p>如果题目给的项行标不是 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span>，要先用乘法交换律把因子重排，使行标成为自然顺序，同时记下列标的排列。</p>\n<p><strong>第二步：写出列标排列。</strong></p>\n<p><strong>第三步：计算列标排列的逆序数。</strong></p>\n<p><strong>第四步：由奇偶性判断符号：偶取正，奇取负。</strong></p>\n<h3 class=\"md-h3\">5. 例题 1：判断 <span class=\"math-inline\">\\(a_{14}a_{23}a_{31}a_{42}\\)</span> 的符号</h3>\n<p>行标已经是 <span class=\"math-inline\">\\(1,2,3,4\\)</span>，列标排列为</p>\n<div class=\"math-display\">$$\n4,3,1,2.\n$$</div>\n<p>计算逆序数：</p>\n<ul><li><span class=\"math-inline\">\\(4\\)</span> 前面没有数，比它大的有 <span class=\"math-inline\">\\(0\\)</span> 个；</li><li><span class=\"math-inline\">\\(3\\)</span> 前面有 <span class=\"math-inline\">\\(4\\)</span>，<span class=\"math-inline\">\\(4&gt;3\\)</span>，有 <span class=\"math-inline\">\\(1\\)</span> 个；</li><li><span class=\"math-inline\">\\(1\\)</span> 前面有 <span class=\"math-inline\">\\(4,3\\)</span>，都比 <span class=\"math-inline\">\\(1\\)</span> 大，有 <span class=\"math-inline\">\\(2\\)</span> 个；</li><li><span class=\"math-inline\">\\(2\\)</span> 前面有 <span class=\"math-inline\">\\(4,3,1\\)</span>，其中 <span class=\"math-inline\">\\(4,3\\)</span> 比 <span class=\"math-inline\">\\(2\\)</span> 大，有 <span class=\"math-inline\">\\(2\\)</span> 个。</li></ul>\n<p>所以</p>\n<div class=\"math-display\">$$\nt(4312)=0+1+2+2=5.\n$$</div>\n<p><span class=\"math-inline\">\\(5\\)</span> 是奇数，符号为</p>\n<div class=\"math-display\">$$\n(-1)^5=-1,\n$$</div>\n<p>因此该项在四阶行列式中取<strong>负号</strong>。</p>\n<h3 class=\"md-h3\">6. 例题 2：行标不是自然顺序的情况</h3>\n<p>判断项 <span class=\"math-inline\">\\(a_{23}a_{14}a_{32}a_{41}\\)</span> 在四阶行列式中的符号。</p>\n<p>先把行标整理成 <span class=\"math-inline\">\\(1,2,3,4\\)</span>：</p>\n<ul><li>含第 <span class=\"math-inline\">\\(1\\)</span> 行的是 <span class=\"math-inline\">\\(a_{14}\\)</span>，放第一；</li><li>含第 <span class=\"math-inline\">\\(2\\)</span> 行的是 <span class=\"math-inline\">\\(a_{23}\\)</span>，放第二；</li><li>含第 <span class=\"math-inline\">\\(3\\)</span> 行的是 <span class=\"math-inline\">\\(a_{32}\\)</span>，放第三；</li><li>含第 <span class=\"math-inline\">\\(4\\)</span> 行的是 <span class=\"math-inline\">\\(a_{41}\\)</span>，放第四。</li></ul>\n<p>变成</p>\n<div class=\"math-display\">$$\na_{14}a_{23}a_{32}a_{41}.\n$$</div>\n<p>列标排列为</p>\n<div class=\"math-display\">$$\n4,3,2,1.\n$$</div>\n<p>逆序数：</p>\n<ul><li><span class=\"math-inline\">\\(4\\)</span> 前面 <span class=\"math-inline\">\\(0\\)</span> 个比它大；</li><li><span class=\"math-inline\">\\(3\\)</span> 前面 <span class=\"math-inline\">\\(4\\)</span> 比它大，<span class=\"math-inline\">\\(1\\)</span> 个；</li><li><span class=\"math-inline\">\\(2\\)</span> 前面 <span class=\"math-inline\">\\(4,3\\)</span> 比它大，<span class=\"math-inline\">\\(2\\)</span> 个；</li><li><span class=\"math-inline\">\\(1\\)</span> 前面 <span class=\"math-inline\">\\(4,3,2\\)</span> 比它大，<span class=\"math-inline\">\\(3\\)</span> 个。</li></ul>\n<p>所以</p>\n<div class=\"math-display\">$$\nt(4321)=0+1+2+3=6,\n$$</div>\n<p>是偶排列，符号为正，该项取 <span class=\"math-inline\">\\(+\\)</span>。</p>\n<h3 class=\"md-h3\">7. 例题 3：数一数四阶行列式共有多少项</h3>\n<p>四阶行列式展开式共有 <span class=\"math-inline\">\\(4!=24\\)</span> 项。每一项都是形如</p>\n<div class=\"math-display\">$$\na_{1p_1}a_{2p_2}a_{3p_3}a_{4p_4}\n$$</div>\n<p>的乘积，其中 <span class=\"math-inline\">\\(p_1p_2p_3p_4\\)</span> 是 <span class=\"math-inline\">\\(1,2,3,4\\)</span> 的排列。</p>\n<p>这些乘积不可能重复：如果两个排列不同，至少有一个位置 <span class=\"math-inline\">\\(p_i\\)</span> 不同，那么第 <span class=\"math-inline\">\\(i\\)</span> 行取到的列就不同，对应的乘积也不同（除非碰巧数值相等，但作为“项”是不同的项）。</p>\n<p>这也解释了为什么不能只算对角线上的项：对角线只是一种很特殊的取法，远远覆盖不了 <span class=\"math-inline\">\\(24\\)</span> 种取法。</p>\n<h3 class=\"md-h3\">8. 常见疑问：为什么行标固定为 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span>，列标用排列？</h3>\n<p>因为每一项必须从每一行取一个元素。既然每一行恰好取一个，就可以按行号 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span> 的顺序把因子排列好。此时第 <span class=\"math-inline\">\\(i\\)</span> 行取到的元素列号记为 <span class=\"math-inline\">\\(p_i\\)</span>。又因为每一列也只能取一个，<span class=\"math-inline\">\\(p_1,\\dots,p_n\\)</span> 必须是 <span class=\"math-inline\">\\(1,\\dots,n\\)</span> 的一个排列。</p>\n<p>如果改用列标固定，行标构成排列，也能定义行列式，结果是一样的，只是那一节通常先用列标排列来写。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>特殊行列式</h2>\n<h3 class=\"md-h3\">1. 对角行列式</h3>\n<p>主对角线以外的元素全为 <span class=\"math-inline\">\\(0\\)</span> 的行列式称为<strong>对角行列式</strong>：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n\\lambda_1 &amp; 0 &amp; \\cdots &amp; 0\\\\\n0 &amp; \\lambda_2 &amp; \\cdots &amp; 0\\\\\n\\vdots &amp; \\vdots &amp; \\ddots &amp; \\vdots\\\\\n0 &amp; 0 &amp; \\cdots &amp; \\lambda_n\n\\end{vmatrix}\n=\\lambda_1\\lambda_2\\cdots\\lambda_n.\n$$</div>\n<p><strong>为什么？</strong></p>\n<p>按照定义，每一项都要从每一行取一个元素。看第一行：除了 <span class=\"math-inline\">\\(a_{11}=\\lambda_1\\)</span>，其他都是 <span class=\"math-inline\">\\(0\\)</span>，所以要想乘积不为 <span class=\"math-inline\">\\(0\\)</span>，第一行只能取第 <span class=\"math-inline\">\\(1\\)</span> 列。看第二行：第 <span class=\"math-inline\">\\(1\\)</span> 列已经被第一行用了，其他非零的只有 <span class=\"math-inline\">\\(a_{22}=\\lambda_2\\)</span>，所以只能取第 <span class=\"math-inline\">\\(2\\)</span> 列。依此类推，第 <span class=\"math-inline\">\\(i\\)</span> 行只能取第 <span class=\"math-inline\">\\(i\\)</span> 列。</p>\n<p>于是唯一可能不为零的项是</p>\n<div class=\"math-display\">$$\na_{11}a_{22}\\cdots a_{nn}=\\lambda_1\\lambda_2\\cdots\\lambda_n.\n$$</div>\n<p>它的列标排列是 <span class=\"math-inline\">\\(12\\cdots n\\)</span>，逆序数为 <span class=\"math-inline\">\\(0\\)</span>，符号为正。其他项都含有至少一个 <span class=\"math-inline\">\\(0\\)</span>，所以总和就是 <span class=\"math-inline\">\\(\\lambda_1\\cdots\\lambda_n\\)</span>。</p>\n<h3 class=\"md-h3\">2. 上三角和下三角行列式</h3>\n<p>主对角线下方元素全为 <span class=\"math-inline\">\\(0\\)</span> 的称为<strong>上三角行列式</strong>：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11} &amp; a_{12} &amp; \\cdots &amp; a_{1n}\\\\\n0 &amp; a_{22} &amp; \\cdots &amp; a_{2n}\\\\\n\\vdots &amp; \\vdots &amp; \\ddots &amp; \\vdots\\\\\n0 &amp; 0 &amp; \\cdots &amp; a_{nn}\n\\end{vmatrix}\n=a_{11}a_{22}\\cdots a_{nn}.\n$$</div>\n<p>主对角线上方元素全为 <span class=\"math-inline\">\\(0\\)</span> 的称为<strong>下三角行列式</strong>：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11} &amp; 0 &amp; \\cdots &amp; 0\\\\\na_{21} &amp; a_{22} &amp; \\cdots &amp; 0\\\\\n\\vdots &amp; \\vdots &amp; \\ddots &amp; \\vdots\\\\\n\\vdots &amp; \\vdots &amp; &amp; \\vdots\\\\\na_{n1} &amp; a_{n2} &amp; \\cdots &amp; a_{nn}\n\\end{vmatrix}\n=a_{11}a_{22}\\cdots a_{nn}.\n$$</div>\n<p><strong>为什么上三角只有主对角线那一项非零？</strong></p>\n<p>在上三角行列式中，当 <span class=\"math-inline\">\\(i&gt;j\\)</span> 时 <span class=\"math-inline\">\\(a_{ij}=0\\)</span>，也就是说第 <span class=\"math-inline\">\\(i\\)</span> 行只有在第 <span class=\"math-inline\">\\(i\\)</span> 列及更靠右的列才可能非零。</p>\n<ul><li>看最后一行第 <span class=\"math-inline\">\\(n\\)</span> 行：只有当列号 <span class=\"math-inline\">\\(p_n\\ge n\\)</span> 时才可能非零，而最大列号就是 <span class=\"math-inline\">\\(n\\)</span>，所以只能取 <span class=\"math-inline\">\\(p_n=n\\)</span>，即取 <span class=\"math-inline\">\\(a_{nn}\\)</span>；</li><li>看第 <span class=\"math-inline\">\\(n-1\\)</span> 行：需要 <span class=\"math-inline\">\\(p_{n-1}\\ge n-1\\)</span>，但第 <span class=\"math-inline\">\\(n\\)</span> 列已经被第 <span class=\"math-inline\">\\(n\\)</span> 行用了，所以只能取 <span class=\"math-inline\">\\(p_{n-1}=n-1\\)</span>，即 <span class=\"math-inline\">\\(a_{n-1,n-1}\\)</span>；</li><li>继续往上，<span class=\"math-inline\">\\(p_{n-2}=n-2\\)</span>，……，最后 <span class=\"math-inline\">\\(p_1=1\\)</span>。</li></ul>\n<p>所以唯一可能非零的项是 <span class=\"math-inline\">\\(a_{11}a_{22}\\cdots a_{nn}\\)</span>，符号为正。下三角行列式同理，从第一行开始看，只能依次取主对角线上的元素。</p>\n<h3 class=\"md-h3\">3. 副对角行列式</h3>\n<p>副对角线上方和下方都为零，只有副对角线上可能有非零元素：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n0 &amp; \\cdots &amp; 0 &amp; a_{1n}\\\\\n0 &amp; \\cdots &amp; a_{2,n-1} &amp; 0\\\\\n\\vdots &amp; \\ddots &amp; \\vdots &amp; \\vdots\\\\\na_{n1} &amp; \\cdots &amp; 0 &amp; 0\n\\end{vmatrix}\n=(-1)^{\\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\\cdots a_{n1}.\n$$</div>\n<p><strong>这个符号是怎么来的？</strong></p>\n<p>和上面一样，唯一可能不为零的项是</p>\n<div class=\"math-display\">$$\na_{1n}a_{2,n-1}\\cdots a_{n2}a_{n1}.\n$$</div>\n<p>它的行标为 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span>，列标排列为</p>\n<div class=\"math-display\">$$\nn,\\ n-1,\\ \\dots,\\ 2,\\ 1.\n$$</div>\n<p>这个排列的逆序数等于从 <span class=\"math-inline\">\\(n\\)</span> 个数中任取两个数构成逆序的对数：</p>\n<div class=\"math-display\">$$\nt(n,n-1,\\dots,1)=\\binom{n}{2}=\\frac{n(n-1)}{2}.\n$$</div>\n<p>因为任意两个数都是大的在前、小的在后，每一对都构成逆序。因此符号为</p>\n<div class=\"math-display\">$$\n(-1)^{\\frac{n(n-1)}{2}}.\n$$</div>\n<p>所以副对角行列式除了乘上副对角线元素之积，还要乘一个符号因子 <span class=\"math-inline\">\\((-1)^{n(n-1)/2}\\)</span>。</p>\n<h3 class=\"md-h3\">4. 副对角符号的几种情形</h3>\n<p>把 <span class=\"math-inline\">\\(n=1,2,3,4,5\\)</span> 代入 <span class=\"math-inline\">\\(\\frac{n(n-1)}{2}\\)</span>：</p>\n<div class=\"table-wrap\"><table><thead><tr><th><span class=\"math-inline\">\\(n\\)</span></th><th><span class=\"math-inline\">\\(n(n-1)/2\\)</span></th><th>符号</th></tr></thead><tbody><tr><td><span class=\"math-inline\">\\(1\\)</span></td><td><span class=\"math-inline\">\\(0\\)</span></td><td><span class=\"math-inline\">\\(+\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(2\\)</span></td><td><span class=\"math-inline\">\\(1\\)</span></td><td><span class=\"math-inline\">\\(-\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(3\\)</span></td><td><span class=\"math-inline\">\\(3\\)</span></td><td><span class=\"math-inline\">\\(-\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(4\\)</span></td><td><span class=\"math-inline\">\\(6\\)</span></td><td><span class=\"math-inline\">\\(+\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(5\\)</span></td><td><span class=\"math-inline\">\\(10\\)</span></td><td><span class=\"math-inline\">\\(+\\)</span></td></tr></tbody></table></div>\n<p>所以：</p>\n<ul><li>二阶副对角线：<span class=\"math-inline\">\\(a_{12}a_{21}\\)</span> 前取负号，即 <span class=\"math-inline\">\\(-a_{12}a_{21}\\)</span>；</li><li>三阶副对角线：符号为负；</li><li>四阶副对角线：符号为正；</li><li>五阶副对角线：符号为正。</li></ul>\n<p>不要只记“副对角线总取负号”，那是错的。要看具体阶数 <span class=\"math-inline\">\\(n\\)</span>。</p>\n<h3 class=\"md-h3\">5. 例题：四阶副对角行列式</h3>\n<p>计算副对角线上的元素全为 <span class=\"math-inline\">\\(1\\)</span>、其余元素全为 <span class=\"math-inline\">\\(0\\)</span> 的四阶行列式：</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n0&amp;0&amp;0&amp;1\\\\\n0&amp;0&amp;1&amp;0\\\\\n0&amp;1&amp;0&amp;0\\\\\n1&amp;0&amp;0&amp;0\n\\end{vmatrix}.\n$$</div>\n<p>这是四阶副对角行列式，<span class=\"math-inline\">\\(n=4\\)</span>，符号因子为</p>\n<div class=\"math-display\">$$\n(-1)^{\\frac{4\\times3}{2}}=(-1)^6=1.\n$$</div>\n<p>副对角线元素之积为 <span class=\"math-inline\">\\(1\\cdot1\\cdot1\\cdot1=1\\)</span>，所以</p>\n<div class=\"math-display\">$$\nD=1\\times1=1.\n$$</div>\n<p>类似地，如果是三阶，符号因子 <span class=\"math-inline\">\\((-1)^3=-1\\)</span>，同样的副对角线全 <span class=\"math-inline\">\\(1\\)</span> 的行列式值为 <span class=\"math-inline\">\\(-1\\)</span>。</p>\n<h3 class=\"md-h3\">6. 例题：利用三角行列式快速计算</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n2&amp;3&amp;5&amp;7\\\\\n0&amp;1&amp;4&amp;6\\\\\n0&amp;0&amp;-2&amp;8\\\\\n0&amp;0&amp;0&amp;3\n\\end{vmatrix}.\n$$</div>\n<p>这是上三角行列式，等于主对角线元素之积：</p>\n<div class=\"math-display\">$$\n2\\times1\\times(-2)\\times3=-12.\n$$</div>\n<p>注意不需要管右上角那些非零元素，它们不会影响结果；只要主对角线以下全是 <span class=\"math-inline\">\\(0\\)</span>，就按主对角线相乘。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li><span class=\"math-inline\">\\(n\\)</span> 阶行列式共有 <span class=\"math-inline\">\\(n!\\)</span> 项，不是 <span class=\"math-inline\">\\(n\\)</span> 项，也不是 <span class=\"math-inline\">\\(2n\\)</span> 项。</li><li>每一项必须从不同行、不同列各取一个元素；出现同一行或同一列两个元素相乘的项是错的。</li><li>判断符号时，先看行标是不是 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span>；不是的话要先重排，不能直接读列标。</li><li>逆序数奇偶看的是列标排列的逆序数，不是行标排列的逆序数。</li><li>副对角行列式不是“总取负号”，要乘 <span class=\"math-inline\">\\((-1)^{n(n-1)/2}\\)</span>；四阶副对角符号是正的。</li><li>三角行列式只对“主对角线型”成立：上三角、下三角都等于主对角线乘积；副对角线型要另外加符号。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li><span class=\"math-inline\">\\(n\\)</span> 阶行列式定义：</li></ul>\n<div class=\"math-display\">$$\n  \\sum_{p_1p_2\\cdots p_n}(-1)^{t(p_1p_2\\cdots p_n)}a_{1p_1}a_{2p_2}\\cdots a_{np_n}.\n  $$</div>\n<ul><li>共 <span class=\"math-inline\">\\(n!\\)</span> 项；每项取自不同行不同列；符号由列标排列的奇偶性决定。</li><li>对角、上三角、下三角行列式都等于主对角线元素之积。</li><li>副对角行列式等于 <span class=\"math-inline\">\\((-1)^{n(n-1)/2}\\)</span> 乘以副对角线元素之积。</li></ul>",
          "questions": [
            {
              "id": "ch01-s3-kp1-01",
              "chapter": 1,
              "section": 3,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "$n$ 阶行列式的定义式中共有（ ）项。",
              "options": [
                "$n$",
                "$n^2$",
                "$n!$",
                "$2n$"
              ],
              "answer": [
                2
              ],
              "explanation": "求和遍历 $1,2,\\dots,n$ 的所有排列，共 $n!$ 项，每项是不同行不同列的 $n$ 个元素之积。"
            },
            {
              "id": "ch01-s3-kp1-02",
              "chapter": 1,
              "section": 3,
              "kp": 1,
              "type": "single",
              "difficulty": 2,
              "stem": "$4$ 阶行列式中，项 $a_{14}a_{23}a_{31}a_{42}$ 的符号为（ ）。",
              "options": [
                "正",
                "负",
                "取决于 $a_{ij}$ 的符号",
                "该项一定为零"
              ],
              "answer": [
                1
              ],
              "explanation": "行标为自然顺序，列标排列 $4312$ 的逆序数 $t=0+1+2+2=5$ 为奇数，故取负号。"
            },
            {
              "id": "ch01-s3-kp2-01",
              "chapter": 1,
              "section": 3,
              "kp": 2,
              "type": "fill",
              "difficulty": 1,
              "stem": "上三角行列式 $\\begin{vmatrix}1&2&3&4\\\\0&2&5&6\\\\0&0&3&7\\\\0&0&0&4\\end{vmatrix}=$ ____。",
              "answer": [
                "24"
              ],
              "explanation": "上三角行列式等于主对角线元素之积：$1\\times2\\times3\\times4=24$。"
            },
            {
              "id": "ch01-s3-kp2-02",
              "chapter": 1,
              "section": 3,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "副对角线上元素全为 $1$、其余元素全为 $0$ 的 $4$ 阶行列式的值为（ ）。",
              "options": [
                "$1$",
                "$-1$",
                "$0$",
                "$24$"
              ],
              "answer": [
                0
              ],
              "explanation": "副对角行列式的值为 $(-1)^{n(n-1)/2}$ 乘副对角线元素之积。$n=4$ 时指数为 $6$，$(-1)^6=1$。"
            }
          ],
          "source": "content/ch01/s03.md"
        },
        {
          "id": "ch01-s4",
          "num": 4,
          "title": "行列式的性质",
          "pages": "p.7–15",
          "hours": 2.5,
          "kps": [
            {
              "idx": 1,
              "title": "转置、对换与数乘",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "拆项与倍加",
              "anchor": "kp-2"
            },
            {
              "idx": 3,
              "title": "化三角法与计算策略",
              "anchor": "kp-3"
            }
          ],
          "html": "<h1 class=\"md-h1\">1.4 行列式的性质</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解行列式的六条性质分别说的是什么，并知道每条性质为什么成立</li><li>会用行（列）变换把行列式化成上三角行列式再求值</li><li>会利用“两行（列）成比例或相同则行列式为零”快速判断行列式</li><li>记住交换两行要变号、倍加不变号、数乘只作用于一行（列）这些关键规则</li></ul>\n<h2 class=\"md-h2\">为什么要学性质</h2>\n<p>如果每次都按定义把 <span class=\"math-inline\">\\(n\\)</span> 阶行列式展开，四阶就有 <span class=\"math-inline\">\\(24\\)</span> 项，五阶有 <span class=\"math-inline\">\\(120\\)</span> 项，阶数再高根本算不动。</p>\n<p>但实际题目里的行列式往往有很多 <span class=\"math-inline\">\\(0\\)</span>、成比例的行，或者可以通过简单变形变成上三角行列式。<strong>行列式的性质就是用来把复杂行列式变简单的。</strong></p>\n<p>这一节先讲六条性质，再讲如何用它们设计计算步骤。初学时不要死背“性质几是什么”，而要记住每一条在<strong>解决什么问题</strong>：</p>\n<ul><li>哪些操作不改变行列式的值？</li><li>哪些操作会让行列式变号或乘以一个倍数？</li><li>哪些特征能直接说明行列式等于 <span class=\"math-inline\">\\(0\\)</span>？</li><li>怎样把一个普通行列式变成容易算的上三角行列式？</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>转置、对换与数乘</h2>\n<h3 class=\"md-h3\">1. 性质 1：转置不改变行列式的值</h3>\n<p>把行列式 <span class=\"math-inline\">\\(D\\)</span> 的第 <span class=\"math-inline\">\\(i\\)</span> 行变成第 <span class=\"math-inline\">\\(i\\)</span> 列，得到的行列式称为 <span class=\"math-inline\">\\(D\\)</span> 的<strong>转置行列式</strong>，记作 <span class=\"math-inline\">\\(D^T\\)</span>：</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\na_{11}&amp;a_{12}&amp;\\cdots&amp;a_{1n}\\\\\na_{21}&amp;a_{22}&amp;\\cdots&amp;a_{2n}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\na_{n1}&amp;a_{n2}&amp;\\cdots&amp;a_{nn}\n\\end{vmatrix},\n\\qquad\nD^T=\\begin{vmatrix}\na_{11}&amp;a_{21}&amp;\\cdots&amp;a_{n1}\\\\\na_{12}&amp;a_{22}&amp;\\cdots&amp;a_{n2}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\na_{1n}&amp;a_{2n}&amp;\\cdots&amp;a_{nn}\n\\end{vmatrix}.\n$$</div>\n<p><strong>性质 1</strong>：</p>\n<div class=\"math-display\">$$\nD=D^T.\n$$</div>\n<p>用二阶行列式验证：</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}a&amp;b\\\\c&amp;d\\end{vmatrix}=ad-bc,\\qquad\nD^T=\\begin{vmatrix}a&amp;c\\\\b&amp;d\\end{vmatrix}=ad-bc,\n$$</div>\n<p>确实相等。</p>\n<p><strong>这条性质有什么用？</strong></p>\n<p>它告诉我们：行列式中“行”和“列”的地位是对称的。因此：</p>\n<ul><li>对行成立的性质，对列也成立；</li><li>计算时如果某一列更好操作，可以按列做变换；</li><li>证明时也可以把行列式转置，从列的角度看问题。</li></ul>\n<p>后面提到“某一行（列）”时，通常就同时包含了行和列两种情形，不必再重复证明。</p>\n<h3 class=\"md-h3\">2. 性质 2：互换两行（列），行列式变号</h3>\n<p>把行列式的第 <span class=\"math-inline\">\\(i\\)</span> 行和第 <span class=\"math-inline\">\\(j\\)</span> 行互换，记作 <span class=\"math-inline\">\\(r_i\\leftrightarrow r_j\\)</span>，则</p>\n<div class=\"math-display\">$$\nD\\ \\xrightarrow{r_i\\leftrightarrow r_j}\\ -D.\n$$</div>\n<p>交换两列 <span class=\"math-inline\">\\(c_i\\leftrightarrow c_j\\)</span> 也一样变号。</p>\n<p><strong>为什么？</strong></p>\n<p>回顾 <span class=\"math-inline\">\\(n\\)</span> 阶行列式的定义，每一项是</p>\n<div class=\"math-display\">$$\na_{1p_1}a_{2p_2}\\cdots a_{np_n},\n$$</div>\n<p>符号由列标排列的逆序数决定。</p>\n<p>交换第 <span class=\"math-inline\">\\(i\\)</span> 行和第 <span class=\"math-inline\">\\(j\\)</span> 行，相当于在新的行列式中，每一项里原本属于第 <span class=\"math-inline\">\\(i\\)</span> 行的元素和属于第 <span class=\"math-inline\">\\(j\\)</span> 行的元素互换了位置。把交换后的项按新的行顺序重排时，列标排列相对于原来的排列发生了一次对换。上一节学过：一次对换改变排列的奇偶性，所以每一项的符号都反向，整个行列式也就变成原来的相反数。</p>\n<p>也可以直接用二阶行列式验证：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;2\\\\3&amp;4\\end{vmatrix}=4-6=-2,\n\\qquad\n\\begin{vmatrix}3&amp;4\\\\1&amp;2\\end{vmatrix}=6-4=2.\n$$</div>\n<p>交换两行后确实变号。</p>\n<p><strong>推论：有两行（列）完全相同的行列式等于 <span class=\"math-inline\">\\(0\\)</span>。</strong></p>\n<p>证明很简单：设 <span class=\"math-inline\">\\(D\\)</span> 有两行相同。交换这两行后，数表看起来没有任何变化，所以新的行列式还是 <span class=\"math-inline\">\\(D\\)</span>。但根据性质 2，交换两行后行列式应该变成 <span class=\"math-inline\">\\(-D\\)</span>。于是</p>\n<div class=\"math-display\">$$\nD=-D\\Longrightarrow 2D=0\\Longrightarrow D=0.\n$$</div>\n<p>更一般地，如果两行（列）<strong>对应元素成比例</strong>，行列式也等于 <span class=\"math-inline\">\\(0\\)</span>（见下面的性质 4）。</p>\n<h3 class=\"md-h3\">3. 性质 3：某一行（列）的公因子可以提到行列式外面</h3>\n<p>某一行（列）的所有元素都乘以同一个数 <span class=\"math-inline\">\\(k\\)</span>，等于用 <span class=\"math-inline\">\\(k\\)</span> 乘这个行列式。记作 <span class=\"math-inline\">\\(r_i\\times k\\)</span> 或 <span class=\"math-inline\">\\(c_j\\times k\\)</span>：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11}&amp;\\cdots&amp;a_{1n}\\\\\n\\vdots&amp;&amp;\\vdots\\\\\nka_{i1}&amp;\\cdots&amp;ka_{in}\\\\\n\\vdots&amp;&amp;\\vdots\\\\\na_{n1}&amp;\\cdots&amp;a_{nn}\n\\end{vmatrix}\n=k\\begin{vmatrix}\na_{11}&amp;\\cdots&amp;a_{1n}\\\\\n\\vdots&amp;&amp;\\vdots\\\\\na_{i1}&amp;\\cdots&amp;a_{in}\\\\\n\\vdots&amp;&amp;\\vdots\\\\\na_{n1}&amp;\\cdots&amp;a_{nn}\n\\end{vmatrix}.\n$$</div>\n<p><strong>为什么？</strong></p>\n<p>按定义展开时，每一项都恰好从第 <span class=\"math-inline\">\\(i\\)</span> 行取一个元素。现在第 <span class=\"math-inline\">\\(i\\)</span> 行的每个元素都乘了 <span class=\"math-inline\">\\(k\\)</span>，所以每一项都乘了 <span class=\"math-inline\">\\(k\\)</span>。<span class=\"math-inline\">\\(k\\)</span> 与求和无关，可以提到求和号外面，于是整个行列式乘 <span class=\"math-inline\">\\(k\\)</span>。</p>\n<p>反过来用就是：<strong>如果某一行（列）有公因子，可以把它提到行列式记号外面。</strong> 例如</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}2&amp;4\\\\1&amp;3\\end{vmatrix}\n=2\\begin{vmatrix}1&amp;2\\\\1&amp;3\\end{vmatrix}\n=2(3-2)=2.\n$$</div>\n<p>第一行有公因子 <span class=\"math-inline\">\\(2\\)</span>，提出去以后剩下 <span class=\"math-inline\">\\(\\begin{vmatrix}1&amp;2\\\\1&amp;3\\end{vmatrix}=3-2=1\\)</span>，乘上 <span class=\"math-inline\">\\(2\\)</span> 得 <span class=\"math-inline\">\\(2\\)</span>。直接算 <span class=\"math-inline\">\\(2\\times3-4\\times1=6-4=2\\)</span>，一致。</p>\n<p><strong>特别注意：是整个矩阵乘 <span class=\"math-inline\">\\(k\\)</span> 时。</strong></p>\n<p>如果 <span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(n\\)</span> 阶方阵，<span class=\"math-inline\">\\(kA\\)</span> 表示矩阵的<strong>每一个元素</strong>都乘 <span class=\"math-inline\">\\(k\\)</span>。每一行都可以提出一个 <span class=\"math-inline\">\\(k\\)</span>，一共有 <span class=\"math-inline\">\\(n\\)</span> 行，所以</p>\n<div class=\"math-display\">$$\n\\det(kA)=k^n\\det A,\n$$</div>\n<p>而不是 <span class=\"math-inline\">\\(k\\det A\\)</span>。</p>\n<p>例如 <span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(3\\)</span> 阶方阵且 <span class=\"math-inline\">\\(|A|=2\\)</span>，那么</p>\n<div class=\"math-display\">$$\n|2A|=2^3|A|=8\\times2=16.\n$$</div>\n<p>很多同学会错算成 <span class=\"math-inline\">\\(2|A|=4\\)</span>，这是把“只乘一行”和“整个矩阵都乘”混了。</p>\n<h3 class=\"md-h3\">4. 性质 4：两行（列）成比例，行列式为零</h3>\n<p>如果行列式中有两行（列）对应元素成比例，那么行列式等于 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p><strong>为什么？</strong></p>\n<p>假设第 <span class=\"math-inline\">\\(j\\)</span> 行是第 <span class=\"math-inline\">\\(i\\)</span> 行的 <span class=\"math-inline\">\\(k\\)</span> 倍，即第 <span class=\"math-inline\">\\(j\\)</span> 行的元素为 <span class=\"math-inline\">\\(ka_{i1},\\dots,ka_{in}\\)</span>。由性质 3，可以把第 <span class=\"math-inline\">\\(j\\)</span> 行的公因子 <span class=\"math-inline\">\\(k\\)</span> 提到行列式外面：</p>\n<div class=\"math-display\">$$\nD=k\\begin{vmatrix}\n\\text{第 }i\\text{ 行}\\\\\n\\cdots\\\\\n\\text{与第 }i\\text{ 行相同的第 }j\\text{ 行}\\\\\n\\cdots\n\\end{vmatrix}.\n$$</div>\n<p>提出 <span class=\"math-inline\">\\(k\\)</span> 后，第 <span class=\"math-inline\">\\(i\\)</span> 行和第 <span class=\"math-inline\">\\(j\\)</span> 行完全相同，由性质 2 的推论，这个行列式为 <span class=\"math-inline\">\\(0\\)</span>，所以 <span class=\"math-inline\">\\(D=k\\cdot0=0\\)</span>。</p>\n<p>特别地，如果某一行（列）全为 <span class=\"math-inline\">\\(0\\)</span>，不妨看成它等于另一行的 <span class=\"math-inline\">\\(0\\)</span> 倍，行列式也为 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<h3 class=\"md-h3\">5. 性质 1–4 小结表</h3>\n<div class=\"table-wrap\"><table><thead><tr><th>操作/特征</th><th>行列式的变化</th></tr></thead><tbody><tr><td>转置（行变列）</td><td>值不变</td></tr><tr><td>交换两行（列）</td><td>值变号</td></tr><tr><td>某一行（列）乘 <span class=\"math-inline\">\\(k\\)</span></td><td>行列式乘 <span class=\"math-inline\">\\(k\\)</span></td></tr><tr><td>整个 <span class=\"math-inline\">\\(n\\)</span> 阶矩阵乘 <span class=\"math-inline\">\\(k\\)</span></td><td>行列式乘 <span class=\"math-inline\">\\(k^n\\)</span></td></tr><tr><td>某一行（列）有公因子 <span class=\"math-inline\">\\(k\\)</span></td><td>可把 <span class=\"math-inline\">\\(k\\)</span> 提到外面</td></tr><tr><td>两行（列）相同或成比例</td><td>行列式为 <span class=\"math-inline\">\\(0\\)</span></td></tr><tr><td>某一行（列）全为 <span class=\"math-inline\">\\(0\\)</span></td><td>行列式为 <span class=\"math-inline\">\\(0\\)</span></td></tr></tbody></table></div>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>拆项与倍加</h2>\n<h3 class=\"md-h3\">1. 性质 5：某一行的和可以拆成两个行列式</h3>\n<p>如果行列式的某一行（列）的每个元素都是两个数之和，例如第 <span class=\"math-inline\">\\(i\\)</span> 行为</p>\n<div class=\"math-display\">$$\na_{i1}+b_{i1},\\quad a_{i2}+b_{i2},\\quad \\dots,\\quad a_{in}+b_{in},\n$$</div>\n<p>那么它可以拆成两个行列式之和：这两个行列式除了第 <span class=\"math-inline\">\\(i\\)</span> 行以外，其余各行都与原行列式相同，第 <span class=\"math-inline\">\\(i\\)</span> 行分别为 <span class=\"math-inline\">\\(a_{i1},\\dots,a_{in}\\)</span> 和 <span class=\"math-inline\">\\(b_{i1},\\dots,b_{in}\\)</span>。</p>\n<p>写出来就是</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n\\cdots&amp;\\cdots&amp;\\cdots\\\\\na_{i1}+b_{i1}&amp;a_{i2}+b_{i2}&amp;\\cdots&amp;a_{in}+b_{in}\\\\\n\\cdots&amp;\\cdots&amp;\\cdots\n\\end{vmatrix}\n=\n\\begin{vmatrix}\n\\cdots&amp;\\cdots&amp;\\cdots\\\\\na_{i1}&amp;a_{i2}&amp;\\cdots&amp;a_{in}\\\\\n\\cdots&amp;\\cdots&amp;\\cdots\n\\end{vmatrix}\n+\n\\begin{vmatrix}\n\\cdots&amp;\\cdots&amp;\\cdots\\\\\nb_{i1}&amp;b_{i2}&amp;\\cdots&amp;b_{in}\\\\\n\\cdots&amp;\\cdots&amp;\\cdots\n\\end{vmatrix}.\n$$</div>\n<p><strong>为什么？</strong></p>\n<p>按定义，每一项从第 <span class=\"math-inline\">\\(i\\)</span> 行取一个元素。这个元素是 <span class=\"math-inline\">\\(a_{ij}+b_{ij}\\)</span>。把所有项相加时，可以把每个 <span class=\"math-inline\">\\(a_{ij}+b_{ij}\\)</span> 拆成 <span class=\"math-inline\">\\(a_{ij}\\)</span> 和 <span class=\"math-inline\">\\(b_{ij}\\)</span> 两部分，分别求和，就得到右边的两个行列式。</p>\n<h3 class=\"md-h3\">2. 用数字验证性质 5</h3>\n<p>取二阶行列式</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}3&amp;7\\\\5&amp;6\\end{vmatrix}\n=\\begin{vmatrix}1+2&amp;3+4\\\\5&amp;6\\end{vmatrix}.\n$$</div>\n<p>按性质 5，它应该等于</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;3\\\\5&amp;6\\end{vmatrix}\n+\n\\begin{vmatrix}2&amp;4\\\\5&amp;6\\end{vmatrix}.\n$$</div>\n<p>分别算：</p>\n<ul><li><span class=\"math-inline\">\\(\\begin{vmatrix}1&amp;3\\\\5&amp;6\\end{vmatrix}=1\\times6-3\\times5=6-15=-9\\)</span>；</li><li><span class=\"math-inline\">\\(\\begin{vmatrix}2&amp;4\\\\5&amp;6\\end{vmatrix}=2\\times6-4\\times5=12-20=-8\\)</span>；</li><li>右边之和：<span class=\"math-inline\">\\(-9+(-8)=-17\\)</span>。</li></ul>\n<p>而左边</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}3&amp;7\\\\5&amp;6\\end{vmatrix}=3\\times6-7\\times5=18-35=-17.\n$$</div>\n<p>两边相等。</p>\n<p><strong>注意：一次只能拆一行（列）。</strong> 如果两行都是和，必须分两次拆，会得到四项，而不是直接写成两个行列式。不要犯“每行都同时拆”的错误。</p>\n<h3 class=\"md-h3\">3. 性质 6：倍加不改变行列式的值</h3>\n<p>把行列式的某一行（列）各元素乘以同一个数 <span class=\"math-inline\">\\(k\\)</span>，加到另一行（列）对应的元素上，行列式的值不变。通常记作</p>\n<div class=\"math-display\">$$\nr_i+k r_j\n$$</div>\n<p>表示“把第 <span class=\"math-inline\">\\(j\\)</span> 行的 <span class=\"math-inline\">\\(k\\)</span> 倍加到第 <span class=\"math-inline\">\\(i\\)</span> 行上”。列操作类似记作 <span class=\"math-inline\">\\(c_i+k c_j\\)</span>。</p>\n<p><strong>为什么倍加不改变值？</strong></p>\n<p>设把第 <span class=\"math-inline\">\\(j\\)</span> 行的 <span class=\"math-inline\">\\(k\\)</span> 倍加到第 <span class=\"math-inline\">\\(i\\)</span> 行。新第 <span class=\"math-inline\">\\(i\\)</span> 行第 <span class=\"math-inline\">\\(\\ell\\)</span> 列的元素是</p>\n<div class=\"math-display\">$$\na_{i\\ell}+k a_{j\\ell}\\quad(\\ell=1,\\dots,n).\n$$</div>\n<p>由性质 5，新行列式可以拆成两个行列式之和：</p>\n<ul><li>第一个行列式：第 <span class=\"math-inline\">\\(i\\)</span> 行保持原来的 <span class=\"math-inline\">\\(a_{i1},\\dots,a_{in}\\)</span>，就是原行列式 <span class=\"math-inline\">\\(D\\)</span>；</li><li>第二个行列式：第 <span class=\"math-inline\">\\(i\\)</span> 行变成 <span class=\"math-inline\">\\(ka_{j1},\\dots,ka_{jn}\\)</span>，而第 <span class=\"math-inline\">\\(j\\)</span> 行还是 <span class=\"math-inline\">\\(a_{j1},\\dots,a_{jn}\\)</span>。</li></ul>\n<p>第二个行列式里，第 <span class=\"math-inline\">\\(i\\)</span> 行是第 <span class=\"math-inline\">\\(j\\)</span> 行的 <span class=\"math-inline\">\\(k\\)</span> 倍，两行成比例，由性质 4 它等于 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p>所以新行列式等于</p>\n<div class=\"math-display\">$$\nD+0=D.\n$$</div>\n<p>这就是为什么<strong>倍加是计算行列式时最安全、最常用的操作</strong>：它不会改变值，也不需要额外记符号。</p>\n<h3 class=\"md-h3\">4. 用数字验证性质 6</h3>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}1&amp;2\\\\3&amp;4\\end{vmatrix}=1\\times4-2\\times3=4-6=-2.\n$$</div>\n<p>作 <span class=\"math-inline\">\\(r_2-3r_1\\)</span>（把第一行的 <span class=\"math-inline\">\\(-3\\)</span> 倍加到第二行）： 第二行变成</p>\n<div class=\"math-display\">$$\n(3,4)-3(1,2)=(3-3,\\ 4-6)=(0,-2).\n$$</div>\n<p>新行列式</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;2\\\\0&amp;-2\\end{vmatrix}=1\\times(-2)-2\\times0=-2,\n$$</div>\n<p>和原来相等。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>化三角法与计算策略</h2>\n<h3 class=\"md-h3\">1. 核心思路：用倍加把主对角线下方变零</h3>\n<p>回忆上一节：上三角行列式等于主对角线元素之积，很容易算。所以计算一个普通行列式的基本策略是：</p>\n<ol><li>用性质 6（倍加）把主对角线下方元素逐个变成 <span class=\"math-inline\">\\(0\\)</span>；</li><li>必要时用性质 2（交换两行），但交换要记得变号；</li><li>如果有公因子，可以用性质 3 提出去，使数字变小，但提出去要乘回来；</li><li>化为上三角后，把主对角线元素相乘。</li></ol>\n<p>具体地说，假设要消去第 <span class=\"math-inline\">\\(j\\)</span> 行第 <span class=\"math-inline\">\\(1\\)</span> 列的元素 <span class=\"math-inline\">\\(a_{j1}\\)</span>，且第一行第一列 <span class=\"math-inline\">\\(a_{11}\\ne0\\)</span>，可以作</p>\n<div class=\"math-display\">$$\nr_j-\\frac{a_{j1}}{a_{11}}r_1.\n$$</div>\n<p>这样第 <span class=\"math-inline\">\\(j\\)</span> 行第 <span class=\"math-inline\">\\(1\\)</span> 列变成</p>\n<div class=\"math-display\">$$\na_{j1}-\\frac{a_{j1}}{a_{11}}\\cdot a_{11}=0.\n$$</div>\n<p>为了避免分数，实际做题时可以先把某一行乘适当的数，或者先交换行让主元变成 <span class=\"math-inline\">\\(1\\)</span> 或 <span class=\"math-inline\">\\(-1\\)</span>。但要注意：<strong>把某一行乘 <span class=\"math-inline\">\\(k\\)</span> 相当于把整个行列式乘 <span class=\"math-inline\">\\(k\\)</span></strong>，如果用了这种操作，最后必须除回来，或者把 <span class=\"math-inline\">\\(k\\)</span> 记在行列式外面。</p>\n<h3 class=\"md-h3\">2. 例题 1：化上三角计算三阶行列式</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n2&amp;1&amp;0\\\\\n1&amp;3&amp;1\\\\\n0&amp;1&amp;2\n\\end{vmatrix}.\n$$</div>\n<p><strong>第一步：选一个方便的主元。</strong></p>\n<p>第一行第一列是 <span class=\"math-inline\">\\(2\\)</span>，第二行第一列是 <span class=\"math-inline\">\\(1\\)</span>。为了避免分数，可以交换第一行和第二行，让左上角变成 <span class=\"math-inline\">\\(1\\)</span>。交换两行要变号：</p>\n<div class=\"math-display\">$$\nD=-\\begin{vmatrix}\n1&amp;3&amp;1\\\\\n2&amp;1&amp;0\\\\\n0&amp;1&amp;2\n\\end{vmatrix}.\n$$</div>\n<p><strong>第二步：消去第一列下方元素。</strong></p>\n<p>把第一行的 <span class=\"math-inline\">\\(-2\\)</span> 倍加到第二行，即 <span class=\"math-inline\">\\(r_2-2r_1\\)</span>： 第二行变成</p>\n<div class=\"math-display\">$$\n(2,1,0)-2(1,3,1)=(0,\\ 1-6,\\ 0-2)=(0,-5,-2).\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nD=-\\begin{vmatrix}\n1&amp;3&amp;1\\\\\n0&amp;-5&amp;-2\\\\\n0&amp;1&amp;2\n\\end{vmatrix}.\n$$</div>\n<p><strong>第三步：消去第二列下方的 <span class=\"math-inline\">\\(1\\)</span>。</strong></p>\n<p>现在第二行第二列是 <span class=\"math-inline\">\\(-5\\)</span>，第三行第二列是 <span class=\"math-inline\">\\(1\\)</span>。为了不出现分数，可以再交换第二行和第三行，交换一次又变一次号，前面的负号再乘一个负号变成正号：</p>\n<div class=\"math-display\">$$\nD=+\\begin{vmatrix}\n1&amp;3&amp;1\\\\\n0&amp;1&amp;2\\\\\n0&amp;-5&amp;-2\n\\end{vmatrix}.\n$$</div>\n<p><strong>第四步：把第二行的 <span class=\"math-inline\">\\(5\\)</span> 倍加到第三行，即 <span class=\"math-inline\">\\(r_3+5r_2\\)</span>：</strong></p>\n<p>第三行变成</p>\n<div class=\"math-display\">$$\n(0,-5,-2)+5(0,1,2)=(0,\\ 0,\\ -2+10)=(0,0,8).\n$$</div>\n<p>于是</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n1&amp;3&amp;1\\\\\n0&amp;1&amp;2\\\\\n0&amp;0&amp;8\n\\end{vmatrix}.\n$$</div>\n<p><strong>第五步：这是上三角行列式，直接算主对角线乘积：</strong></p>\n<div class=\"math-display\">$$\nD=1\\times1\\times8=8.\n$$</div>\n<p>所以原行列式的值为 <span class=\"math-inline\">\\(8\\)</span>。</p>\n<p>注意整个过程符号的变化：交换了两次，每次变号，负负得正；倍加两次，不变号。最后结果 <span class=\"math-inline\">\\(8\\)</span> 与直接计算或按行展开的结果一致。</p>\n<h3 class=\"md-h3\">3. 例题 2：先提公因子，再发现成比例</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n3&amp;6&amp;9\\\\\n2&amp;5&amp;7\\\\\n1&amp;3&amp;4\n\\end{vmatrix}.\n$$</div>\n<p><strong>第一步：看第一行。</strong></p>\n<p>第一行 <span class=\"math-inline\">\\(3,6,9\\)</span> 有公因子 <span class=\"math-inline\">\\(3\\)</span>，由性质 3 提到外面：</p>\n<div class=\"math-display\">$$\nD=3\\begin{vmatrix}\n1&amp;2&amp;3\\\\\n2&amp;5&amp;7\\\\\n1&amp;3&amp;4\n\\end{vmatrix}.\n$$</div>\n<p><strong>第二步：用第一行把下面两行的第一列消成 <span class=\"math-inline\">\\(0\\)</span>。</strong></p>\n<p>作 <span class=\"math-inline\">\\(r_2-2r_1\\)</span>：</p>\n<div class=\"math-display\">$$\n(2,5,7)-2(1,2,3)=(0,1,1).\n$$</div>\n<p>作 <span class=\"math-inline\">\\(r_3-r_1\\)</span>：</p>\n<div class=\"math-display\">$$\n(1,3,4)-(1,2,3)=(0,1,1).\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nD=3\\begin{vmatrix}\n1&amp;2&amp;3\\\\\n0&amp;1&amp;1\\\\\n0&amp;1&amp;1\n\\end{vmatrix}.\n$$</div>\n<p><strong>第三步：发现第二行和第三行完全相同。</strong></p>\n<p>有两行相同的行列式等于 <span class=\"math-inline\">\\(0\\)</span>，所以括号里的行列式为 <span class=\"math-inline\">\\(0\\)</span>，从而</p>\n<div class=\"math-display\">$$\nD=3\\times0=0.\n$$</div>\n<p>这里不需要继续化三角：观察行列式的结构，比机械计算更省事。</p>\n<h3 class=\"md-h3\">4. 例题 3：直接判断为零的几种情况</h3>\n<p>判断下列行列式是否为零：</p>\n<p><strong>（1）</strong></p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n1&amp;2&amp;3\\\\\n2&amp;4&amp;6\\\\\n7&amp;8&amp;9\n\\end{vmatrix}.\n$$</div>\n<p>第二行是第一行的 <span class=\"math-inline\">\\(2\\)</span> 倍，两行成比例，所以行列式为 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p><strong>（2）</strong></p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n1&amp;2&amp;3\\\\\n0&amp;0&amp;0\\\\\n4&amp;5&amp;6\n\\end{vmatrix}.\n$$</div>\n<p>第二行全为 <span class=\"math-inline\">\\(0\\)</span>，所以行列式为 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p><strong>（3）</strong></p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n1&amp;2&amp;3\\\\\n4&amp;5&amp;6\\\\\n1&amp;2&amp;3\n\\end{vmatrix}.\n$$</div>\n<p>第一行和第三行相同，所以行列式为 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p>看到这些结构时，不要急着展开，先用性质判断，能节省大量计算。</p>\n<h3 class=\"md-h3\">5. 计算时的检查清单</h3>\n<p>每次算行列式前，可以按下面顺序观察：</p>\n<ol><li><strong>有没有全零行（列）？</strong> 有就为 <span class=\"math-inline\">\\(0\\)</span>；</li><li><strong>有没有两行（列）相同或成比例？</strong> 有就为 <span class=\"math-inline\">\\(0\\)</span>；</li><li><strong>有没有某行（列）的公因子？</strong> 可以先提出来，使数字变小；</li><li><strong>能不能用倍加制造 <span class=\"math-inline\">\\(0\\)</span>，化成上三角？</strong> 这是最常用的方法；</li><li><strong>如果交换了两行（列），符号记了没有？最后有没有变号？</strong></li><li><strong>有没有把“整个矩阵乘 <span class=\"math-inline\">\\(k\\)</span>”和“一行乘 <span class=\"math-inline\">\\(k\\)</span>”混淆？</strong></li></ol>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>交换两行（列）要变号，倍加 <span class=\"math-inline\">\\(r_i+k r_j\\)</span> <strong>不变号</strong>。做题时把交换的负号写在等号前面，避免忘记。</li><li>某一行乘 <span class=\"math-inline\">\\(k\\)</span> 时，行列式的值乘 <span class=\"math-inline\">\\(k\\)</span>；整个 <span class=\"math-inline\">\\(n\\)</span> 阶矩阵乘 <span class=\"math-inline\">\\(k\\)</span>，行列式乘 <span class=\"math-inline\">\\(k^n\\)</span>，不是 <span class=\"math-inline\">\\(k\\)</span>。</li><li>提取公因子只能从一行或一列中提取；不要把不同行的公因子重复提取。</li><li>拆项性质一次只能拆一行（列），不能把两行同时拆。</li><li>化三角时，倍加操作中作为“参照”的行不能被改变；例如 <span class=\"math-inline\">\\(r_2-2r_1\\)</span> 时，第一行保持不动。</li><li>交换行、提取公因子、倍加这些操作都只作用于当前行列式，不要和后面第三章用初等变换求矩阵的秩混为一谈。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>性质 1：<span class=\"math-inline\">\\(D=D^T\\)</span>，行与列地位对称。</li><li>性质 2：互换两行（列）变号；两行（列）相同则 <span class=\"math-inline\">\\(D=0\\)</span>。</li><li>性质 3：一行（列）乘 <span class=\"math-inline\">\\(k\\)</span>，<span class=\"math-inline\">\\(D\\)</span> 乘 <span class=\"math-inline\">\\(k\\)</span>；整个 <span class=\"math-inline\">\\(n\\)</span> 阶矩阵乘 <span class=\"math-inline\">\\(k\\)</span>，<span class=\"math-inline\">\\(D\\)</span> 乘 <span class=\"math-inline\">\\(k^n\\)</span>。</li><li>性质 4：两行（列）成比例则 <span class=\"math-inline\">\\(D=0\\)</span>。</li><li>性质 5：某一行（列）是两数之和时，可以拆成两个行列式之和（一次只拆一行/列）。</li><li>性质 6：把某行（列）的 <span class=\"math-inline\">\\(k\\)</span> 倍加到另一行（列），<span class=\"math-inline\">\\(D\\)</span> 不变。</li><li>计算策略：先观察零行、成比例、公因子；再用倍加化上三角；交换两行要变号；最后用主对角线相乘。</li></ul>",
          "questions": [
            {
              "id": "ch01-s4-kp1-01",
              "chapter": 1,
              "section": 4,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "交换行列式的两行，行列式的值（ ）。",
              "options": [
                "不变",
                "变为相反数",
                "变为原来的两倍",
                "变为零"
              ],
              "answer": [
                1
              ],
              "explanation": "由行列式的性质2，互换两行（列）行列式变号。"
            },
            {
              "id": "ch01-s4-kp1-02",
              "chapter": 1,
              "section": 4,
              "kp": 1,
              "type": "fill",
              "difficulty": 2,
              "stem": "已知三阶行列式 $D=2$，把它的每一行都乘以 $2$ 得到新行列式，则新行列式的值为 ____。",
              "answer": [
                "16"
              ],
              "explanation": "由性质 3，某一行乘 $2$，行列式就乘 $2$。三行分别都乘 $2$，相当于一共提出 $2^3$，所以新行列式为 $2^3\\times2=16$。"
            },
            {
              "id": "ch01-s4-kp2-01",
              "chapter": 1,
              "section": 4,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "已知 $\\begin{vmatrix}1&2\\\\4&5\\end{vmatrix}=-3$，$\\begin{vmatrix}3&1\\\\4&5\\end{vmatrix}=11$，则 $\\begin{vmatrix}4&3\\\\4&5\\end{vmatrix}=$ ____。",
              "answer": [
                "8"
              ],
              "explanation": "第一行 $(4,3)=(1,2)+(3,1)$，其余行相同，由性质5可拆成两个行列式之和：$-3+11=8$。"
            },
            {
              "id": "ch01-s4-kp3-01",
              "chapter": 1,
              "section": 4,
              "kp": 3,
              "type": "single",
              "difficulty": 1,
              "stem": "下列对行列式的操作中，一定不改变行列式值的是（ ）。",
              "options": [
                "把某一行乘以 $2$",
                "把某行的 $2$ 倍加到另一行",
                "交换两行",
                "把两行同时乘以 $2$"
              ],
              "answer": [
                1
              ],
              "explanation": "性质6：把某一行（列）的 $k$ 倍加到另一行（列），行列式的值不变；其余操作都会使行列式按倍数或变号。"
            },
            {
              "id": "ch01-s4-kp3-02",
              "chapter": 1,
              "section": 4,
              "kp": 3,
              "type": "fill",
              "difficulty": 2,
              "stem": "$\\begin{vmatrix}2&1&0\\\\1&3&1\\\\0&1&2\\end{vmatrix}=$ ____。",
              "answer": [
                "8"
              ],
              "explanation": "用行变换化为上三角：交换第 1、2 行（变号），作 $r_2-2r_1$，再交换第 2、3 行（再变号，两次变号抵消），最后作 $r_3+5r_2$，得 $\\begin{vmatrix}1&3&1\\\\0&1&2\\\\0&0&8\\end{vmatrix}$。故原行列式 $=1\\times1\\times8=8$。"
            }
          ],
          "source": "content/ch01/s04.md"
        },
        {
          "id": "ch01-s5",
          "num": 5,
          "title": "行列式按行（列）展开",
          "pages": "p.15–21",
          "hours": 3,
          "kps": [
            {
              "idx": 1,
              "title": "余子式与代数余子式",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "展开定理与异行余子式",
              "anchor": "kp-2"
            },
            {
              "idx": 3,
              "title": "范德蒙德行列式",
              "anchor": "kp-3"
            }
          ],
          "html": "<h1 class=\"md-h1\">1.5 行列式按行（列）展开</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解余子式和代数余子式的定义，特别是符号 <span class=\"math-inline\">\\((-1)^{i+j}\\)</span> 从哪里来</li><li>掌握行列式按行（列）展开定理，并会用“先化零、再展开”的方法降阶计算</li><li>理解“某一行元素乘另一行代数余子式之和为零”这一推论</li><li>记住范德蒙德行列式的结果，并知道角标顺序</li></ul>\n<h2 class=\"md-h2\">为什么要学展开</h2>\n<p>前面把行列式化成上三角是一种通用方法，但有时矩阵里本来就有很多 <span class=\"math-inline\">\\(0\\)</span>，例如</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n0&amp;2&amp;0&amp;0\\\\\n1&amp;0&amp;0&amp;0\\\\\n0&amp;0&amp;3&amp;4\\\\\n0&amp;0&amp;5&amp;6\n\\end{vmatrix}.\n$$</div>\n<p>这时如果还按部就班地消元，反而麻烦。更自然的想法是：<strong>某一行只有一个非零元素，就按这一行把四阶降成三阶；再找一行展开，继续降阶。</strong></p>\n<p>这就是行列式的<strong>降阶展开</strong>。它的核心问题是：</p>\n<blockquote><p>删掉一行一列后，剩下的低阶行列式前面要不要加负号？怎么加？</p></blockquote>\n<p>答案就是余子式和代数余子式的区别。</p>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>余子式与代数余子式</h2>\n<h3 class=\"md-h3\">1. 余子式</h3>\n<p>在 <span class=\"math-inline\">\\(n\\)</span> 阶行列式中，划去元素 <span class=\"math-inline\">\\(a_{ij}\\)</span> 所在的第 <span class=\"math-inline\">\\(i\\)</span> 行和第 <span class=\"math-inline\">\\(j\\)</span> 列，剩下的 <span class=\"math-inline\">\\((n-1)\\)</span> 阶行列式叫做元素 <span class=\"math-inline\">\\(a_{ij}\\)</span> 的<strong>余子式</strong>，记作</p>\n<div class=\"math-display\">$$\nM_{ij}.\n$$</div>\n<p>“余”就是“剩下的”意思。注意：<span class=\"math-inline\">\\(M_{ij}\\)</span> 是一个 <span class=\"math-inline\">\\((n-1)\\)</span> 阶行列式，不是一个数；算出来以后才是一个数。</p>\n<p><strong>例子：</strong> 在</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n1&amp;2&amp;3\\\\\n4&amp;5&amp;6\\\\\n7&amp;8&amp;9\n\\end{vmatrix}\n$$</div>\n<p>中，求 <span class=\"math-inline\">\\(a_{23}=6\\)</span> 的余子式 <span class=\"math-inline\">\\(M_{23}\\)</span>。</p>\n<p><span class=\"math-inline\">\\(a_{23}\\)</span> 在第 <span class=\"math-inline\">\\(2\\)</span> 行、第 <span class=\"math-inline\">\\(3\\)</span> 列。划掉第 <span class=\"math-inline\">\\(2\\)</span> 行和第 <span class=\"math-inline\">\\(3\\)</span> 列，剩下的元素是</p>\n<div class=\"math-display\">$$\n\\begin{matrix}\n1&amp;2\\\\\n7&amp;8\n\\end{matrix}\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nM_{23}=\\begin{vmatrix}1&amp;2\\\\7&amp;8\\end{vmatrix}=1\\times8-2\\times7=8-14=-6.\n$$</div>\n<h3 class=\"md-h3\">2. 代数余子式</h3>\n<p>单有余子式还不够，因为降阶展开时有的位置要带负号。为此定义<strong>代数余子式</strong>：</p>\n<div class=\"math-display\">$$\nA_{ij}=(-1)^{i+j}M_{ij}.\n$$</div>\n<p>也就是说，在余子式 <span class=\"math-inline\">\\(M_{ij}\\)</span> 前面乘上符号因子 <span class=\"math-inline\">\\((-1)^{i+j}\\)</span>：</p>\n<ul><li>如果 <span class=\"math-inline\">\\(i+j\\)</span> 是偶数，<span class=\"math-inline\">\\(A_{ij}=M_{ij}\\)</span>；</li><li>如果 <span class=\"math-inline\">\\(i+j\\)</span> 是奇数，<span class=\"math-inline\">\\(A_{ij}=-M_{ij}\\)</span>。</li></ul>\n<p>例如上面的 <span class=\"math-inline\">\\(a_{23}\\)</span>：<span class=\"math-inline\">\\(i+j=2+3=5\\)</span> 是奇数，所以</p>\n<div class=\"math-display\">$$\nA_{23}=(-1)^5M_{23}=-(-6)=6.\n$$</div>\n<p><strong>符号规律可以画成“棋盘格”：</strong></p>\n<p>对于 <span class=\"math-inline\">\\(3\\)</span> 阶行列式，各位置的 <span class=\"math-inline\">\\((-1)^{i+j}\\)</span> 符号为</p>\n<div class=\"math-display\">$$\n\\begin{matrix}\n+&amp;-&amp;+\\\\\n-&amp;+&amp;-\\\\\n+&amp;-&amp;+\n\\end{matrix}\n$$</div>\n<p>对于 <span class=\"math-inline\">\\(4\\)</span> 阶，则是</p>\n<div class=\"math-display\">$$\n\\begin{matrix}\n+&amp;-&amp;+&amp;-\\\\\n-&amp;+&amp;-&amp;+\\\\\n+&amp;-&amp;+&amp;-\\\\\n-&amp;+&amp;-&amp;+\n\\end{matrix}\n$$</div>\n<p>左上角 <span class=\"math-inline\">\\(a_{11}\\)</span> 对应 <span class=\"math-inline\">\\((-1)^{1+1}=+\\)</span>，然后每向右或向下走一格，符号交替。这个棋盘的配色和“黑白相间”一样。</p>\n<p>但考试时不要只凭感觉画棋盘，记住公式 <span class=\"math-inline\">\\(A_{ij}=(-1)^{i+j}M_{ij}\\)</span> 最稳妥：先算 <span class=\"math-inline\">\\(i+j\\)</span> 的奇偶，再决定是否变号。</p>\n<h3 class=\"md-h3\">3. 引理：一行只有一个非零元素时</h3>\n<p><strong>引理</strong>：如果行列式的第 <span class=\"math-inline\">\\(i\\)</span> 行除了 <span class=\"math-inline\">\\(a_{ij}\\)</span> 以外其余元素全为 <span class=\"math-inline\">\\(0\\)</span>，那么这个行列式等于</p>\n<div class=\"math-display\">$$\na_{ij}A_{ij}.\n$$</div>\n<p>例如</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n0&amp;0&amp;5\\\\\n1&amp;2&amp;3\\\\\n4&amp;6&amp;7\n\\end{vmatrix}\n$$</div>\n<p>第一行只有 <span class=\"math-inline\">\\(a_{13}=5\\)</span> 非零。按引理，它应该等于</p>\n<div class=\"math-display\">$$\na_{13}A_{13}=5\\cdot(-1)^{1+3}\\begin{vmatrix}1&amp;2\\\\4&amp;6\\end{vmatrix}\n=5\\times1\\times(6-8)=5\\times(-2)=-10.\n$$</div>\n<p>可以验证一下：按第一行展开（虽然下一部分才正式讲，但这里是引理），其他两项都是 <span class=\"math-inline\">\\(0\\)</span>，只剩下 <span class=\"math-inline\">\\(a_{13}A_{13}\\)</span>。</p>\n<p><strong>为什么这个引理成立？</strong></p>\n<p>按定义，每一项都要从第 <span class=\"math-inline\">\\(i\\)</span> 行取一个元素。现在第 <span class=\"math-inline\">\\(i\\)</span> 行只有第 <span class=\"math-inline\">\\(j\\)</span> 列的元素 <span class=\"math-inline\">\\(a_{ij}\\)</span> 非零，所以要想乘积不为 <span class=\"math-inline\">\\(0\\)</span>，第 <span class=\"math-inline\">\\(i\\)</span> 行只能取 <span class=\"math-inline\">\\(a_{ij}\\)</span>。选好 <span class=\"math-inline\">\\(a_{ij}\\)</span> 后，列 <span class=\"math-inline\">\\(j\\)</span> 就不能再用了；剩下的 <span class=\"math-inline\">\\(n-1\\)</span> 行从剩下的 <span class=\"math-inline\">\\(n-1\\)</span> 列中各取一个，正好构成一个 <span class=\"math-inline\">\\((n-1)\\)</span> 阶行列式的展开。再考虑列标排列的符号变化，最终正好得到 <span class=\"math-inline\">\\((-1)^{i+j}\\)</span> 乘 <span class=\"math-inline\">\\(M_{ij}\\)</span>，也就是 <span class=\"math-inline\">\\(A_{ij}\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>展开定理与异行余子式</h2>\n<h3 class=\"md-h3\">1. 按行（列）展开定理</h3>\n<p><strong>定理（行列式按行（列）展开）</strong>：行列式等于它的任一行（列）各元素与其对应的代数余子式乘积之和。</p>\n<p>如果按第 <span class=\"math-inline\">\\(i\\)</span> 行展开：</p>\n<div class=\"math-display\">$$\nD=a_{i1}A_{i1}+a_{i2}A_{i2}+\\cdots+a_{in}A_{in}\n=\\sum_{j=1}^{n}a_{ij}A_{ij}.\n$$</div>\n<p>如果按第 <span class=\"math-inline\">\\(j\\)</span> 列展开：</p>\n<div class=\"math-display\">$$\nD=a_{1j}A_{1j}+a_{2j}A_{2j}+\\cdots+a_{nj}A_{nj}\n=\\sum_{i=1}^{n}a_{ij}A_{ij}.\n$$</div>\n<p><strong>怎么理解这个公式？</strong></p>\n<p>回顾行列式的定义：每一项都从第 <span class=\"math-inline\">\\(i\\)</span> 行取一个元素。第 <span class=\"math-inline\">\\(i\\)</span> 行有 <span class=\"math-inline\">\\(n\\)</span> 个元素 <span class=\"math-inline\">\\(a_{i1},\\dots,a_{in}\\)</span>，按照“第 <span class=\"math-inline\">\\(i\\)</span> 行取的是哪一个元素”把所有项分成 <span class=\"math-inline\">\\(n\\)</span> 组：</p>\n<ul><li>第一组：第 <span class=\"math-inline\">\\(i\\)</span> 行取 <span class=\"math-inline\">\\(a_{i1}\\)</span>，其余部分合并起来就是 <span class=\"math-inline\">\\(a_{i1}\\)</span> 乘一个 <span class=\"math-inline\">\\((n-1)\\)</span> 阶行列式，带上符号正好是 <span class=\"math-inline\">\\(a_{i1}A_{i1}\\)</span>；</li><li>第二组：第 <span class=\"math-inline\">\\(i\\)</span> 行取 <span class=\"math-inline\">\\(a_{i2}\\)</span>，同理得到 <span class=\"math-inline\">\\(a_{i2}A_{i2}\\)</span>；</li><li>……</li><li>第 <span class=\"math-inline\">\\(n\\)</span> 组：得到 <span class=\"math-inline\">\\(a_{in}A_{in}\\)</span>。</li></ul>\n<p>把 <span class=\"math-inline\">\\(n\\)</span> 组相加就是上面的公式。</p>\n<p><strong>实际计算时怎么用？</strong></p>\n<p>当然选<strong>零元素最多</strong>的一行或一列展开。如果某一行只有一个非零元素，就只需要算一个 <span class=\"math-inline\">\\((n-1)\\)</span> 阶行列式，前面那个引理就是它的特例。如果某一行有多个非零元素，也可以先利用行列式的性质（倍加）把这一行的其他元素化为 <span class=\"math-inline\">\\(0\\)</span>，再展开。</p>\n<h3 class=\"md-h3\">2. 例题 1：按第一行展开</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n3&amp;0&amp;0\\\\\n1&amp;2&amp;0\\\\\n4&amp;5&amp;6\n\\end{vmatrix}.\n$$</div>\n<p>第一行只有 <span class=\"math-inline\">\\(a_{11}=3\\)</span> 非零，其他都是 <span class=\"math-inline\">\\(0\\)</span>。按第一行展开：</p>\n<div class=\"math-display\">$$\nD=a_{11}A_{11}+a_{12}A_{12}+a_{13}A_{13}.\n$$</div>\n<p>其中</p>\n<div class=\"math-display\">$$\nA_{11}=(-1)^{1+1}\\begin{vmatrix}2&amp;0\\\\5&amp;6\\end{vmatrix}\n=1\\times(2\\times6-0\\times5)=12,\n$$</div>\n<p>而 <span class=\"math-inline\">\\(a_{12}=a_{13}=0\\)</span>，所以后面两项都是 <span class=\"math-inline\">\\(0\\)</span>。因此</p>\n<div class=\"math-display\">$$\nD=3\\times12=36.\n$$</div>\n<p>这个行列式其实是下三角行列式，主对角线乘积为 <span class=\"math-inline\">\\(3\\times2\\times6=36\\)</span>，和展开结果一致。</p>\n<h3 class=\"md-h3\">3. 例题 2：按含零最多的行（列）展开</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n1&amp;2&amp;0&amp;0\\\\\n0&amp;3&amp;0&amp;0\\\\\n0&amp;0&amp;4&amp;5\\\\\n0&amp;0&amp;6&amp;7\n\\end{vmatrix}.\n$$</div>\n<p>观察：第二行只有 <span class=\"math-inline\">\\(a_{22}=3\\)</span> 非零，按第二行展开最方便。</p>\n<p>按第二行展开：</p>\n<div class=\"math-display\">$$\nD=a_{21}A_{21}+a_{22}A_{22}+a_{23}A_{23}+a_{24}A_{24}.\n$$</div>\n<p>由于 <span class=\"math-inline\">\\(a_{21}=a_{23}=a_{24}=0\\)</span>，只剩</p>\n<div class=\"math-display\">$$\nD=3A_{22}=3(-1)^{2+2}\n\\begin{vmatrix}\n1&amp;0&amp;0\\\\\n0&amp;4&amp;5\\\\\n0&amp;6&amp;7\n\\end{vmatrix}.\n$$</div>\n<p>剩下的三阶行列式第一列只有 <span class=\"math-inline\">\\(1\\)</span> 非零，再按第一列展开：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n1&amp;0&amp;0\\\\\n0&amp;4&amp;5\\\\\n0&amp;6&amp;7\n\\end{vmatrix}\n=1\\cdot(-1)^{1+1}\\begin{vmatrix}4&amp;5\\\\6&amp;7\\end{vmatrix}\n=1\\times(28-30)=-2.\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nD=3\\times1\\times(-2)=-6.\n$$</div>\n<p>也可以看出来原行列式是分块对角的：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n\\begin{matrix}1&amp;2\\\\0&amp;3\\end{matrix}&amp;0\\\\\n0&amp;\\begin{matrix}4&amp;5\\\\6&amp;7\\end{matrix}\n\\end{vmatrix}\n=(1\\times3-2\\times0)(4\\times7-5\\times6)\n=3\\times(-2)=-6.\n$$</div>\n<p>分块方法在第二章学分块矩阵以后会更熟练。</p>\n<h3 class=\"md-h3\">4. 先化零，再展开</h3>\n<p>如果一行里有很多非零元素，直接展开会很麻烦。可以先利用倍加性质，在某一行（或列）制造尽可能多的 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p><strong>例题：</strong> 计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n1&amp;2&amp;3\\\\\n4&amp;5&amp;6\\\\\n7&amp;8&amp;10\n\\end{vmatrix}.\n$$</div>\n<p>观察第一列是 <span class=\"math-inline\">\\(1,4,7\\)</span>。用第一行把第二、三行第一列消成 <span class=\"math-inline\">\\(0\\)</span>：</p>\n<ul><li><span class=\"math-inline\">\\(r_2-4r_1\\)</span>：</li></ul>\n<div class=\"math-display\">$$\n  (4,5,6)-4(1,2,3)=(0,\\ 5-8,\\ 6-12)=(0,-3,-6);\n  $$</div>\n<ul><li><span class=\"math-inline\">\\(r_3-7r_1\\)</span>：</li></ul>\n<div class=\"math-display\">$$\n  (7,8,10)-7(1,2,3)=(0,\\ 8-14,\\ 10-21)=(0,-6,-11).\n  $$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n1&amp;2&amp;3\\\\\n0&amp;-3&amp;-6\\\\\n0&amp;-6&amp;-11\n\\end{vmatrix}.\n$$</div>\n<p>按第一列展开：</p>\n<div class=\"math-display\">$$\nD=1\\cdot(-1)^{1+1}\\begin{vmatrix}-3&amp;-6\\\\-6&amp;-11\\end{vmatrix}\n=(-3)(-11)-(-6)(-6)=33-36=-3.\n$$</div>\n<p>也可以继续化上三角：<span class=\"math-inline\">\\(r_3-2r_2\\)</span> 得</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n1&amp;2&amp;3\\\\\n0&amp;-3&amp;-6\\\\\n0&amp;0&amp;1\n\\end{vmatrix},\n$$</div>\n<p>主对角线乘积 <span class=\"math-inline\">\\(1\\times(-3)\\times1=-3\\)</span>。两种方法结果一致。</p>\n<h3 class=\"md-h3\">5. 异行（列）代数余子式之和为零</h3>\n<p><strong>推论</strong>：行列式某一行（列）的元素与另一行（列）对应元素的代数余子式乘积之和等于零。也就是说，如果 <span class=\"math-inline\">\\(k\\ne i\\)</span>，则</p>\n<div class=\"math-display\">$$\na_{i1}A_{k1}+a_{i2}A_{k2}+\\cdots+a_{in}A_{kn}=0.\n$$</div>\n<p>列的情形类似：如果 <span class=\"math-inline\">\\(l\\ne j\\)</span>，则</p>\n<div class=\"math-display\">$$\na_{1j}A_{1l}+a_{2j}A_{2l}+\\cdots+a_{nj}A_{nl}=0.\n$$</div>\n<p><strong>为什么等于零？</strong></p>\n<p>看左边的和式</p>\n<div class=\"math-display\">$$\na_{i1}A_{k1}+a_{i2}A_{k2}+\\cdots+a_{in}A_{kn}.\n$$</div>\n<p>它看起来像是按第 <span class=\"math-inline\">\\(k\\)</span> 行展开的公式，但元素用的却是第 <span class=\"math-inline\">\\(i\\)</span> 行的元素。</p>\n<p>我们可以构造一个新的行列式：把原行列式的第 <span class=\"math-inline\">\\(k\\)</span> 行替换成第 <span class=\"math-inline\">\\(i\\)</span> 行，其余行不变。这个新行列式有两行完全相同（第 <span class=\"math-inline\">\\(i\\)</span> 行和第 <span class=\"math-inline\">\\(k\\)</span> 行），所以它等于 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p>另一方面，按第 <span class=\"math-inline\">\\(k\\)</span> 行展开这个新行列式，第 <span class=\"math-inline\">\\(k\\)</span> 行的元素是 <span class=\"math-inline\">\\(a_{i1},\\dots,a_{in}\\)</span>，而第 <span class=\"math-inline\">\\(k\\)</span> 行的代数余子式与原行列式第 <span class=\"math-inline\">\\(k\\)</span> 行的代数余子式相同（因为余子式划掉的是第 <span class=\"math-inline\">\\(k\\)</span> 行，替换第 <span class=\"math-inline\">\\(k\\)</span> 行不影响余子式）。所以新行列式按第 <span class=\"math-inline\">\\(k\\)</span> 行展开正好就是左边那个和式。于是它等于 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p><strong>这有什么用？</strong> 它是后面矩阵和特征值中一些恒等式（例如逆矩阵公式中的 <span class=\"math-inline\">\\(AA^*=|A|E\\)</span>）的基础。</p>\n<h3 class=\"md-h3\">6. 展开计算的一般步骤</h3>\n<p>遇到一个 <span class=\"math-inline\">\\(4\\)</span> 阶或更高阶行列式，可以按以下流程：</p>\n<ol><li><strong>先看有没有特殊结构</strong>：对角、三角、副对角、分块对角、两行成比例等；</li><li><strong>找零最多的行或列</strong>：如果已经有一个非零元素很多的行/列，优先按它展开；</li><li><strong>如果没有合适的行/列，先制造零</strong>：选一行（列）作“基准”，用倍加把另一行（列）的多个元素消成 <span class=\"math-inline\">\\(0\\)</span>；</li><li><strong>按这一行（列）展开，降一阶</strong>；</li><li><strong>重复以上过程</strong>，直到变成二阶或三阶行列式直接计算。</li></ol>\n<p>记住：<strong>展开定理允许按任意一行（列）展开，选哪一行由你决定。</strong> 选得巧，计算量会少很多。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>范德蒙德行列式</h2>\n<h3 class=\"md-h3\">1. 定义</h3>\n<p>形如</p>\n<div class=\"math-display\">$$\nV_n=\\begin{vmatrix}\n1&amp;1&amp;\\cdots&amp;1\\\\\nx_1&amp;x_2&amp;\\cdots&amp;x_n\\\\\nx_1^2&amp;x_2^2&amp;\\cdots&amp;x_n^2\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\nx_1^{n-1}&amp;x_2^{n-1}&amp;\\cdots&amp;x_n^{n-1}\n\\end{vmatrix}\n$$</div>\n<p>的行列式称为<strong>范德蒙德行列式</strong>。</p>\n<p>它的特点是：</p>\n<ul><li>第一行全是 <span class=\"math-inline\">\\(1\\)</span>；</li><li>第二行是 <span class=\"math-inline\">\\(x_1,x_2,\\dots,x_n\\)</span>；</li><li>第三行是它们的平方；</li><li>……</li><li>最后一行是它们的 <span class=\"math-inline\">\\(n-1\\)</span> 次方；</li><li>每一列对应同一个 <span class=\"math-inline\">\\(x_i\\)</span> 的各次幂。</li></ul>\n<h3 class=\"md-h3\">2. 公式</h3>\n<p>范德蒙德行列式的值为</p>\n<div class=\"math-display\">$$\nV_n=\\prod_{1\\le j&lt;i\\le n}(x_i-x_j).\n$$</div>\n<p>这里 <span class=\"math-inline\">\\(\\prod\\)</span> 表示连乘。这个公式的意思是：</p>\n<blockquote><p>把所有“下标大的 <span class=\"math-inline\">\\(x\\)</span> 减去下标小的 <span class=\"math-inline\">\\(x\\)</span>”的差，全部乘起来。</p></blockquote>\n<p>更直观地写出几个小情形：</p>\n<ul><li><span class=\"math-inline\">\\(n=2\\)</span>：</li></ul>\n<div class=\"math-display\">$$\n  V_2=\\begin{vmatrix}1&amp;1\\\\x_1&amp;x_2\\end{vmatrix}=x_2-x_1.\n  $$</div>\n<ul><li><span class=\"math-inline\">\\(n=3\\)</span>：</li></ul>\n<div class=\"math-display\">$$\n  V_3=(x_2-x_1)(x_3-x_1)(x_3-x_2).\n  $$</div>\n<ul><li><span class=\"math-inline\">\\(n=4\\)</span>：</li></ul>\n<div class=\"math-display\">$$\n  V_4=(x_2-x_1)(x_3-x_1)(x_4-x_1)(x_3-x_2)(x_4-x_2)(x_4-x_3).\n  $$</div>\n<p><strong>注意因子的顺序：</strong> 一定是 <span class=\"math-inline\">\\(x_i-x_j\\)</span> 且 <span class=\"math-inline\">\\(i&gt;j\\)</span>，也就是“大下标减小下标”。例如 <span class=\"math-inline\">\\(x_2-x_1\\)</span>，不是 <span class=\"math-inline\">\\(x_1-x_2\\)</span>。如果写反了一个因子，整体就差一个符号。</p>\n<h3 class=\"md-h3\">3. 为什么 <span class=\"math-inline\">\\(V_3\\)</span> 等于那个乘积</h3>\n<p>我们以 <span class=\"math-inline\">\\(n=3\\)</span> 为例，把推导过程走一遍，你会看到它其实是“化零 + 展开”的运用。</p>\n<p>设</p>\n<div class=\"math-display\">$$\nV_3=\\begin{vmatrix}\n1&amp;1&amp;1\\\\\nx_1&amp;x_2&amp;x_3\\\\\nx_1^2&amp;x_2^2&amp;x_3^2\n\\end{vmatrix}.\n$$</div>\n<p><strong>第一步：用第一列把第二、三列变成有 <span class=\"math-inline\">\\(0\\)</span> 的形式。</strong></p>\n<p>作列变换：</p>\n<ul><li><span class=\"math-inline\">\\(c_2-x_1c_1\\)</span>：第二列变成</li></ul>\n<div class=\"math-display\">$$\n  \\begin{pmatrix}1\\\\x_2\\\\x_2^2\\end{pmatrix}\n  -x_1\\begin{pmatrix}1\\\\x_1\\\\x_1^2\\end{pmatrix}\n  =\\begin{pmatrix}0\\\\x_2-x_1\\\\x_2^2-x_1x_2\\end{pmatrix}\n  =\\begin{pmatrix}0\\\\x_2-x_1\\\\x_2(x_2-x_1)\\end{pmatrix};\n  $$</div>\n<ul><li><span class=\"math-inline\">\\(c_3-x_1c_1\\)</span>：第三列变成</li></ul>\n<div class=\"math-display\">$$\n  \\begin{pmatrix}0\\\\x_3-x_1\\\\x_3(x_3-x_1)\\end{pmatrix}.\n  $$</div>\n<p>于是</p>\n<div class=\"math-display\">$$\nV_3=\\begin{vmatrix}\n1&amp;0&amp;0\\\\\nx_1&amp;x_2-x_1&amp;x_3-x_1\\\\\nx_1^2&amp;x_2(x_2-x_1)&amp;x_3(x_3-x_1)\n\\end{vmatrix}.\n$$</div>\n<p><strong>第二步：按第一行展开。</strong></p>\n<p>只有 <span class=\"math-inline\">\\(a_{11}=1\\)</span> 非零，所以</p>\n<div class=\"math-display\">$$\nV_3=1\\cdot(-1)^{1+1}\n\\begin{vmatrix}\nx_2-x_1&amp;x_3-x_1\\\\\nx_2(x_2-x_1)&amp;x_3(x_3-x_1)\n\\end{vmatrix}.\n$$</div>\n<p><strong>第三步：从每一列提出公因子。</strong></p>\n<p>第一列有公因子 <span class=\"math-inline\">\\(x_2-x_1\\)</span>，第二列有公因子 <span class=\"math-inline\">\\(x_3-x_1\\)</span>，都可以提到行列式外面：</p>\n<div class=\"math-display\">$$\nV_3=(x_2-x_1)(x_3-x_1)\n\\begin{vmatrix}\n1&amp;1\\\\\nx_2&amp;x_3\n\\end{vmatrix}.\n$$</div>\n<p><strong>第四步：计算二阶行列式。</strong></p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;1\\\\x_2&amp;x_3\\end{vmatrix}=x_3-x_2.\n$$</div>\n<p>因此</p>\n<div class=\"math-display\">$$\nV_3=(x_2-x_1)(x_3-x_1)(x_3-x_2).\n$$</div>\n<p>这和公式完全一致。用类似的方法（数学归纳法）可以证明一般的 <span class=\"math-inline\">\\(n\\)</span> 阶公式。</p>\n<h3 class=\"md-h3\">4. 例题：识别并计算范德蒙德行列式</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}\n1&amp;1&amp;1\\\\\n1&amp;2&amp;4\\\\\n1&amp;4&amp;16\n\\end{vmatrix}.\n$$</div>\n<p>先看结构：</p>\n<ul><li>第一行都是 <span class=\"math-inline\">\\(1\\)</span>；</li><li>第二行是 <span class=\"math-inline\">\\(1,2,4\\)</span>；</li><li>第三行是 <span class=\"math-inline\">\\(1^2=1,2^2=4,4^2=16\\)</span>。</li></ul>\n<p>所以它是 <span class=\"math-inline\">\\(x_1=1,x_2=2,x_3=4\\)</span> 的三阶范德蒙德行列式。代入公式：</p>\n<div class=\"math-display\">$$\nD=(x_2-x_1)(x_3-x_1)(x_3-x_2)\n=(2-1)(4-1)(4-2)=1\\times3\\times2=6.\n$$</div>\n<h3 class=\"md-h3\">5. 例题：有相等元素时</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n1&amp;1&amp;1\\\\\n2&amp;3&amp;2\\\\\n4&amp;9&amp;4\n\\end{vmatrix}.\n$$</div>\n<p>这是 <span class=\"math-inline\">\\(x_1=2,x_2=3,x_3=2\\)</span> 的范德蒙德行列式。因为 <span class=\"math-inline\">\\(x_1=x_3\\)</span>，乘积中有因子</p>\n<div class=\"math-display\">$$\nx_3-x_1=2-2=0,\n$$</div>\n<p>所以行列式为 <span class=\"math-inline\">\\(0\\)</span>。从原行列式看，第一列和第三列完全相同，也能直接看出为 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li><span class=\"math-inline\">\\(M_{ij}\\)</span> 是余子式，<span class=\"math-inline\">\\(A_{ij}\\)</span> 是代数余子式，二者差一个符号 <span class=\"math-inline\">\\((-1)^{i+j}\\)</span>；计算代数余子式时不要漏掉符号。</li><li>展开时，元素 <span class=\"math-inline\">\\(a_{ij}\\)</span> 和它的代数余子式 <span class=\"math-inline\">\\(A_{ij}\\)</span> 必须来自同一行或同一列；不能拿第 <span class=\"math-inline\">\\(i\\)</span> 行的元素去乘第 <span class=\"math-inline\">\\(k\\)</span> 行的余子式再声称是行列式的值（那是 <span class=\"math-inline\">\\(0\\)</span>）。</li><li>异行（列）代数余子式乘积之和为 <span class=\"math-inline\">\\(0\\)</span>，不是行列式的值。</li><li>范德蒙德行列式要求第一行全是 <span class=\"math-inline\">\\(1\\)</span>，且各列是同一个 <span class=\"math-inline\">\\(x_i\\)</span> 的 <span class=\"math-inline\">\\(0,1,\\dots,n-1\\)</span> 次幂；如果形式对不上，不能直接套公式。</li><li>范德蒙德公式里是 <span class=\"math-inline\">\\(x_i-x_j\\)</span>（<span class=\"math-inline\">\\(i&gt;j\\)</span>），不是 <span class=\"math-inline\">\\(x_j-x_i\\)</span>，符号不要写反。</li><li>先化零再展开时，化零用的是倍加性质，不改变行列式的值；如果用了换行或提取公因子，要记得相应变号或乘回去。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>余子式 <span class=\"math-inline\">\\(M_{ij}\\)</span>：划去 <span class=\"math-inline\">\\(a_{ij}\\)</span> 所在行和列后的 <span class=\"math-inline\">\\((n-1)\\)</span> 阶行列式。</li><li>代数余子式：<span class=\"math-inline\">\\(A_{ij}=(-1)^{i+j}M_{ij}\\)</span>。</li><li>按第 <span class=\"math-inline\">\\(i\\)</span> 行展开：</li></ul>\n<div class=\"math-display\">$$\n  D=a_{i1}A_{i1}+a_{i2}A_{i2}+\\cdots+a_{in}A_{in}.\n  $$</div>\n<p>  按第 <span class=\"math-inline\">\\(j\\)</span> 列展开类似。</p>\n<ul><li>异行（列）余子式乘积之和为 <span class=\"math-inline\">\\(0\\)</span>。</li><li>计算策略：观察特殊结构 → 选零最多的行（列） → 必要时先化零 → 展开降阶。</li><li>范德蒙德行列式：</li></ul>\n<div class=\"math-display\">$$\n  V_n=\\prod_{1\\le j&lt;i\\le n}(x_i-x_j).\n  $$</div>\n<p>  若某个 <span class=\"math-inline\">\\(x_i=x_j\\)</span>（<span class=\"math-inline\">\\(i\\ne j\\)</span>），则 <span class=\"math-inline\">\\(V_n=0\\)</span>。</p>",
          "questions": [
            {
              "id": "ch01-s5-kp1-01",
              "chapter": 1,
              "section": 5,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "在 $4$ 阶行列式中，元素 $a_{23}$ 的代数余子式 $A_{23}$ 与余子式 $M_{23}$ 的关系是（ ）。",
              "options": [
                "$A_{23}=M_{23}$",
                "$A_{23}=-M_{23}$",
                "$A_{23}=(-1)^4M_{23}$",
                "$A_{23}=2M_{23}$"
              ],
              "answer": [
                1
              ],
              "explanation": "$A_{ij}=(-1)^{i+j}M_{ij}$，$i+j=2+3=5$ 为奇数，所以 $A_{23}=-M_{23}$。"
            },
            {
              "id": "ch01-s5-kp2-01",
              "chapter": 1,
              "section": 5,
              "kp": 2,
              "type": "fill",
              "difficulty": 1,
              "stem": "$\\begin{vmatrix}3&0&0\\\\1&2&0\\\\4&5&6\\end{vmatrix}=$ ____。",
              "answer": [
                "36"
              ],
              "explanation": "按第一行展开：$3\\times(-1)^{1+1}\\begin{vmatrix}2&0\\\\5&6\\end{vmatrix}=3\\times12=36$。"
            },
            {
              "id": "ch01-s5-kp2-02",
              "chapter": 1,
              "section": 5,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $D$ 为 $3$ 阶行列式，则 $a_{11}A_{21}+a_{12}A_{22}+a_{13}A_{23}=$（ ）。",
              "options": [
                "$D$",
                "$-D$",
                "$0$",
                "$2D$"
              ],
              "answer": [
                2
              ],
              "explanation": "这是第 $1$ 行元素与第 $2$ 行对应代数余子式的乘积之和，由展开定理的推论（异行余子式乘积之和）等于 $0$。"
            },
            {
              "id": "ch01-s5-kp3-01",
              "chapter": 1,
              "section": 5,
              "kp": 3,
              "type": "single",
              "difficulty": 2,
              "stem": "三阶范德蒙德行列式 $\\begin{vmatrix}1&1&1\\\\x_1&x_2&x_3\\\\x_1^2&x_2^2&x_3^2\\end{vmatrix}=$（ ）。",
              "options": [
                "$(x_1-x_2)(x_1-x_3)(x_2-x_3)$",
                "$(x_2-x_1)(x_3-x_1)(x_3-x_2)$",
                "$(x_1+x_2+x_3)^3$",
                "$x_1x_2x_3$"
              ],
              "answer": [
                1
              ],
              "explanation": "范德蒙德行列式 $V_3=\\prod_{1\\le j<i\\le3}(x_i-x_j)=(x_2-x_1)(x_3-x_1)(x_3-x_2)$。"
            },
            {
              "id": "ch01-s5-kp3-02",
              "chapter": 1,
              "section": 5,
              "kp": 3,
              "type": "fill",
              "difficulty": 2,
              "stem": "$\\begin{vmatrix}1&1&1\\\\1&2&4\\\\1&4&16\\end{vmatrix}=$ ____。",
              "answer": [
                "6"
              ],
              "explanation": "这是 $x_1=1,x_2=2,x_3=4$ 的三阶范德蒙德行列式，值为 $(2-1)(4-1)(4-2)=6$。"
            }
          ],
          "source": "content/ch01/s05.md"
        }
      ]
    },
    {
      "id": "ch02",
      "num": 2,
      "title": "矩阵及其运算",
      "pages": "p.24–55",
      "hours": 14,
      "sections": [
        {
          "id": "ch02-s1",
          "num": 1,
          "title": "线性方程组和矩阵",
          "pages": "p.24–29",
          "hours": 1.5,
          "kps": [
            {
              "idx": 1,
              "title": "线性方程组与矩阵",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "几种特殊矩阵",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">2.1 线性方程组和矩阵</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解矩阵只是一个“按行、列排好的数表”，但可以表示线性方程组和线性映射</li><li>会把线性方程组写成矩阵形式 <span class=\"math-inline\">\\(Ax=b\\)</span> 和增广矩阵 <span class=\"math-inline\">\\((A\\mid b)\\)</span>，也能反过来从矩阵读出方程组</li><li>认识零矩阵、方阵、对角矩阵、单位矩阵、行（列）矩阵、三角矩阵等常见矩阵</li><li>知道矩阵相等、矩阵乘法合法的条件分别是什么</li></ul>\n<h2 class=\"md-h2\">从方程组到矩阵</h2>\n<p>第一章里，我们写一个线性方程组时要不停地写 <span class=\"math-inline\">\\(x_1,x_2,\\dots,x_n\\)</span>：</p>\n<div class=\"math-display\">$$\n\\begin{cases}\n2x_1+x_2-x_3=1,\\\\\nx_1+3x_2+2x_3=4.\n\\end{cases}\n$$</div>\n<p>你会发现，真正决定这个方程组的其实是两样东西：</p>\n<ol><li>未知量前面的系数：<span class=\"math-inline\">\\(2,1,-1\\)</span> 和 <span class=\"math-inline\">\\(1,3,2\\)</span>；</li><li>等号右边的常数：<span class=\"math-inline\">\\(1\\)</span> 和 <span class=\"math-inline\">\\(4\\)</span>。</li></ol>\n<p>每次解题都抄一遍 <span class=\"math-inline\">\\(x_1,x_2,x_3\\)</span> 很麻烦，所以数学上把系数和常数按原来的位置排成“数表”，就得到了<strong>矩阵</strong>。矩阵本身只是数表，但当它和方程组的系数、常数对应起来后，就能把“解方程组”写成简洁的代数运算。</p>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>线性方程组与矩阵</h2>\n<h3 class=\"md-h3\">1. 一般的线性方程组</h3>\n<p>一般的 <span class=\"math-inline\">\\(m\\)</span> 个方程、<span class=\"math-inline\">\\(n\\)</span> 个未知量的线性方程组写成</p>\n<div class=\"math-display\">$$\n\\begin{cases}\na_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n=b_1,\\\\\na_{21}x_1+a_{22}x_2+\\cdots+a_{2n}x_n=b_2,\\\\\n\\qquad\\cdots\\cdots\\\\\na_{m1}x_1+a_{m2}x_2+\\cdots+a_{mn}x_n=b_m.\n\\end{cases}\n$$</div>\n<p>这里有几点要读清楚：</p>\n<ul><li>一共有 <span class=\"math-inline\">\\(m\\)</span> 个方程，从上到下编号 <span class=\"math-inline\">\\(1,2,\\dots,m\\)</span>；</li><li>一共有 <span class=\"math-inline\">\\(n\\)</span> 个未知量，从左到右编号 <span class=\"math-inline\">\\(x_1,x_2,\\dots,x_n\\)</span>；</li><li><span class=\"math-inline\">\\(a_{ij}\\)</span> 表示第 <span class=\"math-inline\">\\(i\\)</span> 个方程中 <span class=\"math-inline\">\\(x_j\\)</span> 的系数；</li><li><span class=\"math-inline\">\\(b_i\\)</span> 表示第 <span class=\"math-inline\">\\(i\\)</span> 个方程等号右边的常数项。</li></ul>\n<h3 class=\"md-h3\">2. 系数矩阵</h3>\n<p>只把未知量的系数按原来的行、列位置取出来，得到</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}\na_{11}&amp;a_{12}&amp;\\cdots&amp;a_{1n}\\\\\na_{21}&amp;a_{22}&amp;\\cdots&amp;a_{2n}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\na_{m1}&amp;a_{m2}&amp;\\cdots&amp;a_{mn}\n\\end{pmatrix}.\n$$</div>\n<p>这个 <span class=\"math-inline\">\\(m\\)</span> 行 <span class=\"math-inline\">\\(n\\)</span> 列的数表称为方程组的<strong>系数矩阵</strong>，简称为<strong>矩阵</strong>。</p>\n<p>记号说明：</p>\n<ul><li>矩阵用圆括号 <span class=\"math-inline\">\\((\\ )\\)</span> 括起来，也可以用方括号 <span class=\"math-inline\">\\([\\ ]\\)</span>；行列式用的是竖线 <span class=\"math-inline\">\\(|\\ |\\)</span>。矩阵不是行列式，它是一个数表，不是一个数。</li><li>一个矩阵有 <span class=\"math-inline\">\\(m\\)</span> 行、<span class=\"math-inline\">\\(n\\)</span> 列，称为 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵；行数在前，列数在后。</li><li>处在第 <span class=\"math-inline\">\\(i\\)</span> 行第 <span class=\"math-inline\">\\(j\\)</span> 列的数记作 <span class=\"math-inline\">\\(a_{ij}\\)</span>，称为矩阵的元素。</li><li>当 <span class=\"math-inline\">\\(m=n\\)</span> 时，称为<strong><span class=\"math-inline\">\\(n\\)</span> 阶方阵</strong>。</li></ul>\n<h3 class=\"md-h3\">3. 未知量列向量和常数项列向量</h3>\n<p>把 <span class=\"math-inline\">\\(n\\)</span> 个未知量竖着排成一列：</p>\n<div class=\"math-display\">$$\nx=\\begin{pmatrix}x_1\\\\x_2\\\\\\vdots\\\\x_n\\end{pmatrix},\n$$</div>\n<p>把 <span class=\"math-inline\">\\(m\\)</span> 个常数项竖着排成一列：</p>\n<div class=\"math-display\">$$\nb=\\begin{pmatrix}b_1\\\\b_2\\\\\\vdots\\\\b_m\\end{pmatrix}.\n$$</div>\n<p>只有一列的矩阵称为<strong>列矩阵</strong>（或列向量）；只有一行的矩阵称为<strong>行矩阵</strong>（或行向量）。</p>\n<p>这两个记号看起来只是把 <span class=\"math-inline\">\\(x_1,\\dots,x_n\\)</span> 竖过来写，但后面做矩阵乘法时，竖着的列向量非常方便。</p>\n<h3 class=\"md-h3\">4. 矩阵方程 <span class=\"math-inline\">\\(Ax=b\\)</span></h3>\n<p>矩阵乘法怎么算，下一节会详细讲。这里先直接用它来“重新读一遍”方程组。</p>\n<p>按照矩阵乘法规则，</p>\n<div class=\"math-display\">$$\nAx=\n\\begin{pmatrix}\na_{11}&amp;a_{12}&amp;\\cdots&amp;a_{1n}\\\\\na_{21}&amp;a_{22}&amp;\\cdots&amp;a_{2n}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\na_{m1}&amp;a_{m2}&amp;\\cdots&amp;a_{mn}\n\\end{pmatrix}\n\\begin{pmatrix}\nx_1\\\\x_2\\\\\\vdots\\\\x_n\n\\end{pmatrix}\n=\n\\begin{pmatrix}\na_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n\\\\\na_{21}x_1+a_{22}x_2+\\cdots+a_{2n}x_n\\\\\n\\vdots\\\\\na_{m1}x_1+a_{m2}x_2+\\cdots+a_{mn}x_n\n\\end{pmatrix}.\n$$</div>\n<p>于是方程组 <span class=\"math-inline\">\\(m\\)</span> 个等式可以整体写成</p>\n<div class=\"math-display\">$$\nAx=b.\n$$</div>\n<p>这里要注意形状（维度）要对得上：</p>\n<ul><li><span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(m\\times n\\)</span>；</li><li><span class=\"math-inline\">\\(x\\)</span> 是 <span class=\"math-inline\">\\(n\\times1\\)</span>；</li><li>乘积 <span class=\"math-inline\">\\(Ax\\)</span> 是 <span class=\"math-inline\">\\(m\\times1\\)</span>；</li><li><span class=\"math-inline\">\\(b\\)</span> 也是 <span class=\"math-inline\">\\(m\\times1\\)</span>。</li></ul>\n<p>所以 <span class=\"math-inline\">\\(Ax=b\\)</span> 两边都是 <span class=\"math-inline\">\\(m\\)</span> 行的列向量，正好对应 <span class=\"math-inline\">\\(m\\)</span> 个方程。</p>\n<p><strong>例子：</strong> 方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\n2x_1+x_2-x_3=1,\\\\\nx_1+3x_2+2x_3=4\n\\end{cases}\n$$</div>\n<p>有 2 个方程、3 个未知量，所以</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}2&amp;1&amp;-1\\\\1&amp;3&amp;2\\end{pmatrix}_{2\\times3},\\quad\nx=\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix},\\quad\nb=\\begin{pmatrix}1\\\\4\\end{pmatrix}.\n$$</div>\n<p>它的矩阵形式是</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}2&amp;1&amp;-1\\\\1&amp;3&amp;2\\end{pmatrix}\n\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}\n=\n\\begin{pmatrix}1\\\\4\\end{pmatrix},\n$$</div>\n<p>也就是 <span class=\"math-inline\">\\(Ax=b\\)</span>。</p>\n<h3 class=\"md-h3\">5. 增广矩阵</h3>\n<p>为了同时保留系数和常数项，把常数项列 <span class=\"math-inline\">\\(b\\)</span> 并排写在系数矩阵 <span class=\"math-inline\">\\(A\\)</span> 的右边，中间用一条竖线隔开：</p>\n<div class=\"math-display\">$$\n(A\\mid b)=\n\\left(\\begin{array}{ccc|c}\n2&amp;1&amp;-1&amp;1\\\\\n1&amp;3&amp;2&amp;4\n\\end{array}\\right).\n$$</div>\n<p>这个 <span class=\"math-inline\">\\(m\\times(n+1)\\)</span> 矩阵称为方程组的<strong>增广矩阵</strong>。</p>\n<ul><li>竖线左边是系数矩阵 <span class=\"math-inline\">\\(A\\)</span>，有 <span class=\"math-inline\">\\(n\\)</span> 列；</li><li>竖线右边是常数项，有 <span class=\"math-inline\">\\(1\\)</span> 列；</li><li>加起来一共 <span class=\"math-inline\">\\(n+1\\)</span> 列。不要误以为增广矩阵还是 <span class=\"math-inline\">\\(n\\)</span> 列。</li></ul>\n<p>为什么需要增广矩阵？因为以后用初等行变换解方程组时，每一行操作对系数和常数项同时进行，把 <span class=\"math-inline\">\\(A\\)</span> 和 <span class=\"math-inline\">\\(b\\)</span> 并排写在一起可以少抄很多遍。第三章会大量使用它。</p>\n<h3 class=\"md-h3\">6. 从增广矩阵反读方程组</h3>\n<p>给定</p>\n<div class=\"math-display\">$$\n(A\\mid b)=\n\\left(\\begin{array}{ccc|c}\n1&amp;-2&amp;0&amp;3\\\\\n0&amp;1&amp;4&amp;-1\n\\end{array}\\right),\n$$</div>\n<p>表示什么方程组？</p>\n<p>读出系数矩阵和常数项：</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}1&amp;-2&amp;0\\\\0&amp;1&amp;4\\end{pmatrix},\\quad\nb=\\begin{pmatrix}3\\\\-1\\end{pmatrix}.\n$$</div>\n<p>所以方程组为</p>\n<div class=\"math-display\">$$\n\\begin{cases}\nx_1-2x_2=3,\\\\\nx_2+4x_3=-1.\n\\end{cases}\n$$</div>\n<p>注意等式右边第二个是 <span class=\"math-inline\">\\(-1\\)</span>，不要漏掉负号。</p>\n<h3 class=\"md-h3\">7. 矩阵作为线性映射</h3>\n<p>除了看成方程组的系数表，<span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵 <span class=\"math-inline\">\\(A\\)</span> 还可以看成一个“输入—输出”的规则：</p>\n<div class=\"math-display\">$$\n\\mathbb R^n\\longrightarrow\\mathbb R^m,\\qquad x\\longmapsto Ax.\n$$</div>\n<ul><li>输入是 <span class=\"math-inline\">\\(n\\)</span> 维列向量 <span class=\"math-inline\">\\(x\\)</span>；</li><li>输出是 <span class=\"math-inline\">\\(m\\)</span> 维列向量 <span class=\"math-inline\">\\(Ax\\)</span>；</li><li>线性方程组 <span class=\"math-inline\">\\(Ax=b\\)</span> 就是在问：哪个输入 <span class=\"math-inline\">\\(x\\)</span> 经过 <span class=\"math-inline\">\\(A\\)</span> 映射以后等于 <span class=\"math-inline\">\\(b\\)</span>？</li></ul>\n<p>例如</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}2&amp;0\\\\0&amp;3\\end{pmatrix}\n$$</div>\n<p>对应映射</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}x_1\\\\x_2\\end{pmatrix}\n\\longmapsto\n\\begin{pmatrix}2x_1\\\\3x_2\\end{pmatrix},\n$$</div>\n<p>也就是把横坐标拉长到 <span class=\"math-inline\">\\(2\\)</span> 倍、纵坐标拉长到 <span class=\"math-inline\">\\(3\\)</span> 倍。学习矩阵运算时，一边算、一边想“它对向量做了什么变换”，会更容易理解。</p>\n<p><strong>矩阵乘向量的另一种看法（列的组合）：</strong> 设 <span class=\"math-inline\">\\(A\\)</span> 的列依次为 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span>，则</p>\n<div class=\"math-display\">$$\nAx=x_1\\alpha_1+x_2\\alpha_2+\\cdots+x_n\\alpha_n.\n$$</div>\n<p>也就是说，<span class=\"math-inline\">\\(Ax\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的各列按 <span class=\"math-inline\">\\(x\\)</span> 的分量加权相加。这个观点在第四章“向量组的线性组合”中会反复使用。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>几种特殊矩阵</h2>\n<p>下面这些特殊矩阵以后会经常遇到，先认识它们的名字和形状。</p>\n<h3 class=\"md-h3\">1. 零矩阵</h3>\n<p>所有元素都是 <span class=\"math-inline\">\\(0\\)</span> 的 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵，记作 <span class=\"math-inline\">\\(O_{m\\times n}\\)</span>，或者简记为 <span class=\"math-inline\">\\(O\\)</span>。</p>\n<div class=\"math-display\">$$\nO=\\begin{pmatrix}0&amp;0\\\\0&amp;0\\end{pmatrix}.\n$$</div>\n<p>注意：不同形状的零矩阵不是同一个矩阵，例如 <span class=\"math-inline\">\\(O_{2\\times3}\\)</span> 和 <span class=\"math-inline\">\\(O_{3\\times2}\\)</span> 不是同型矩阵。做题时写 <span class=\"math-inline\">\\(O\\)</span> 要结合上下文判断形状。</p>\n<h3 class=\"md-h3\">2. 行矩阵与列矩阵</h3>\n<ul><li>只有一行的矩阵，如 <span class=\"math-inline\">\\(\\begin{pmatrix}1&amp;2&amp;3\\end{pmatrix}\\)</span>，称为<strong>行矩阵</strong>；</li><li>只有一列的矩阵，如 <span class=\"math-inline\">\\(\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}\\)</span>，称为<strong>列矩阵</strong>。</li></ul>\n<p>向量 <span class=\"math-inline\">\\(x=(1,2,3)^T\\)</span> 写成列矩阵就是 <span class=\"math-inline\">\\(\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}\\)</span>，所以列向量和列矩阵是一回事。</p>\n<h3 class=\"md-h3\">3. <span class=\"math-inline\">\\(n\\)</span> 阶方阵</h3>\n<p>行数等于列数的矩阵称为<strong>方阵</strong>，<span class=\"math-inline\">\\(n\\)</span> 行 <span class=\"math-inline\">\\(n\\)</span> 列称为 <span class=\"math-inline\">\\(n\\)</span> 阶方阵。方阵有 <span class=\"math-inline\">\\(n^2\\)</span> 个元素，也有主对角线：</p>\n<div class=\"math-display\">$$\na_{11},a_{22},\\dots,a_{nn}.\n$$</div>\n<p>只有方阵才有行列式；不是方阵的矩阵没有通常意义下的行列式。</p>\n<h3 class=\"md-h3\">4. 对角矩阵</h3>\n<p>主对角线以外的元素全为 <span class=\"math-inline\">\\(0\\)</span> 的方阵称为<strong>对角矩阵</strong>，记作</p>\n<div class=\"math-display\">$$\n\\Lambda=\\operatorname{diag}(\\lambda_1,\\lambda_2,\\dots,\\lambda_n)\n=\n\\begin{pmatrix}\n\\lambda_1&amp;0&amp;\\cdots&amp;0\\\\\n0&amp;\\lambda_2&amp;\\cdots&amp;0\\\\\n\\vdots&amp;\\vdots&amp;\\ddots&amp;\\vdots\\\\\n0&amp;0&amp;\\cdots&amp;\\lambda_n\n\\end{pmatrix}.\n$$</div>\n<p>例如</p>\n<div class=\"math-display\">$$\n\\operatorname{diag}(2,-1,5)=\n\\begin{pmatrix}\n2&amp;0&amp;0\\\\\n0&amp;-1&amp;0\\\\\n0&amp;0&amp;5\n\\end{pmatrix}.\n$$</div>\n<p>对角矩阵的作用很简单：它作用在列向量上时，把第 <span class=\"math-inline\">\\(i\\)</span> 个分量乘 <span class=\"math-inline\">\\(\\lambda_i\\)</span>。</p>\n<h3 class=\"md-h3\">5. 数量矩阵与单位矩阵</h3>\n<p>如果对角矩阵的对角线元素全都相同，即 <span class=\"math-inline\">\\(\\lambda_1=\\cdots=\\lambda_n=\\lambda\\)</span>，则得到<strong>数量矩阵</strong>：</p>\n<div class=\"math-display\">$$\n\\lambda E=\\begin{pmatrix}\n\\lambda&amp;&amp;&amp;\\\\\n&amp;\\lambda&amp;&amp;\\\\\n&amp;&amp;\\ddots&amp;\\\\\n&amp;&amp;&amp;\\lambda\n\\end{pmatrix}.\n$$</div>\n<p>当 <span class=\"math-inline\">\\(\\lambda=1\\)</span> 时，得到<strong>单位矩阵</strong>：</p>\n<div class=\"math-display\">$$\nE=\\begin{pmatrix}\n1&amp;0&amp;\\cdots&amp;0\\\\\n0&amp;1&amp;\\cdots&amp;0\\\\\n\\vdots&amp;\\vdots&amp;\\ddots&amp;\\vdots\\\\\n0&amp;0&amp;\\cdots&amp;1\n\\end{pmatrix}.\n$$</div>\n<p>单位矩阵在矩阵乘法中的作用类似于数 <span class=\"math-inline\">\\(1\\)</span>：对同阶方阵 <span class=\"math-inline\">\\(A\\)</span>，</p>\n<div class=\"math-display\">$$\nEA=AE=A.\n$$</div>\n<p>对一般的 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵 <span class=\"math-inline\">\\(A\\)</span>，则有</p>\n<div class=\"math-display\">$$\nE_mA=A,\\qquad AE_n=A.\n$$</div>\n<p>注意下标表示单位矩阵的阶数，<span class=\"math-inline\">\\(m\\)</span> 和 <span class=\"math-inline\">\\(n\\)</span> 不同时不是同一个矩阵。</p>\n<h3 class=\"md-h3\">6. 上三角矩阵与下三角矩阵</h3>\n<ul><li>主对角线下方元素全为 <span class=\"math-inline\">\\(0\\)</span> 的方阵称为<strong>上三角矩阵</strong>：</li></ul>\n<div class=\"math-display\">$$\n  \\begin{pmatrix}\n  a_{11}&amp;a_{12}&amp;\\cdots&amp;a_{1n}\\\\\n  0&amp;a_{22}&amp;\\cdots&amp;a_{2n}\\\\\n  \\vdots&amp;\\vdots&amp;\\ddots&amp;\\vdots\\\\\n  0&amp;0&amp;\\cdots&amp;a_{nn}\n  \\end{pmatrix}.\n  $$</div>\n<ul><li>主对角线上方元素全为 <span class=\"math-inline\">\\(0\\)</span> 的方阵称为<strong>下三角矩阵</strong>：</li></ul>\n<div class=\"math-display\">$$\n  \\begin{pmatrix}\n  a_{11}&amp;0&amp;\\cdots&amp;0\\\\\n  a_{21}&amp;a_{22}&amp;\\cdots&amp;0\\\\\n  \\vdots&amp;\\vdots&amp;\\ddots&amp;\\vdots\\\\\n  a_{n1}&amp;a_{n2}&amp;\\cdots&amp;a_{nn}\n  \\end{pmatrix}.\n  $$</div>\n<p>对角矩阵既是上三角矩阵，也是下三角矩阵。</p>\n<h3 class=\"md-h3\">7. 矩阵相等</h3>\n<p>两个矩阵相等，必须同时满足：</p>\n<ol><li>形状相同，即行数相同、列数相同；</li><li>对应位置的元素全部相等。</li></ol>\n<p>也就是说，若 <span class=\"math-inline\">\\(A=(a_{ij})_{m\\times n}\\)</span>，<span class=\"math-inline\">\\(B=(b_{ij})_{m\\times n}\\)</span>，则</p>\n<div class=\"math-display\">$$\nA=B\\iff a_{ij}=b_{ij}\\quad(\\text{对任意 }i,j).\n$$</div>\n<p>如果一个是 <span class=\"math-inline\">\\(2\\times3\\)</span>，另一个是 <span class=\"math-inline\">\\(3\\times2\\)</span>，即使元素看起来一样，也不相等。</p>\n<h3 class=\"md-h3\">8. 例题：判断矩阵乘法是否有意义</h3>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(3\\times4\\)</span> 矩阵。判断下面的乘法是否有意义：</p>\n<ul><li><span class=\"math-inline\">\\(E_3A\\)</span>：<span class=\"math-inline\">\\(E_3\\)</span> 是 <span class=\"math-inline\">\\(3\\times3\\)</span>，<span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(3\\times4\\)</span>，内维都是 <span class=\"math-inline\">\\(3\\)</span>，有意义，结果仍为 <span class=\"math-inline\">\\(3\\times4\\)</span>，且 <span class=\"math-inline\">\\(E_3A=A\\)</span>；</li><li><span class=\"math-inline\">\\(AE_4\\)</span>：<span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(3\\times4\\)</span>，<span class=\"math-inline\">\\(E_4\\)</span> 是 <span class=\"math-inline\">\\(4\\times4\\)</span>，内维都是 <span class=\"math-inline\">\\(4\\)</span>，有意义，结果仍为 <span class=\"math-inline\">\\(3\\times4\\)</span>，且 <span class=\"math-inline\">\\(AE_4=A\\)</span>；</li><li><span class=\"math-inline\">\\(AE_3\\)</span>：<span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(3\\times4\\)</span>，<span class=\"math-inline\">\\(E_3\\)</span> 是 <span class=\"math-inline\">\\(3\\times3\\)</span>，内维分别是 <span class=\"math-inline\">\\(4\\)</span> 和 <span class=\"math-inline\">\\(3\\)</span>，不相等，乘法没有意义；</li><li><span class=\"math-inline\">\\(E_4A\\)</span>：<span class=\"math-inline\">\\(E_4\\)</span> 是 <span class=\"math-inline\">\\(4\\times4\\)</span>，<span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(3\\times4\\)</span>，内维分别是 <span class=\"math-inline\">\\(4\\)</span> 和 <span class=\"math-inline\">\\(3\\)</span>，不相等，也没有意义。</li></ul>\n<p>判断口诀：<strong>左矩阵的列数 = 右矩阵的行数</strong>时才有定义；结果的形状是“左行数 × 右列数”。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>矩阵是数表，不是数；行列式是数，两者记号不同（矩阵用圆/方括号，行列式用竖线）。</li><li><span class=\"math-inline\">\\(m\\times n\\)</span> 的写法是行数在前、列数在后，不要按坐标 <span class=\"math-inline\">\\((x,y)\\)</span> 的习惯倒过来想。</li><li>增广矩阵 <span class=\"math-inline\">\\((A\\mid b)\\)</span> 的列数是 <span class=\"math-inline\">\\(n+1\\)</span>，不是 <span class=\"math-inline\">\\(n\\)</span>；“竖线”左边才是系数矩阵。</li><li><span class=\"math-inline\">\\(Ax=b\\)</span> 中的 <span class=\"math-inline\">\\(x,b\\)</span> 都是列向量；若题目写成行向量形式，要记得转置。</li><li>不是方阵就没有通常意义下的行列式；讨论行列式之前先确认矩阵是方阵。</li><li>单位矩阵的阶数要与相乘的矩阵匹配：<span class=\"math-inline\">\\(E_mA=A\\)</span>，<span class=\"math-inline\">\\(AE_n=A\\)</span>，不要把 <span class=\"math-inline\">\\(E_3\\)</span> 和 <span class=\"math-inline\">\\(E_4\\)</span> 混用。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>线性方程组可以写成矩阵方程 <span class=\"math-inline\">\\(Ax=b\\)</span>，也可以写成增广矩阵 <span class=\"math-inline\">\\((A\\mid b)\\)</span>。</li><li><span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(m\\times n\\)</span> 系数矩阵，<span class=\"math-inline\">\\(x\\)</span> 是 <span class=\"math-inline\">\\(n\\times1\\)</span> 未知量列向量，<span class=\"math-inline\">\\(b\\)</span> 是 <span class=\"math-inline\">\\(m\\times1\\)</span> 常数项列向量。</li><li><span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵可以看成从 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 到 <span class=\"math-inline\">\\(\\mathbb R^m\\)</span> 的线性映射 <span class=\"math-inline\">\\(x\\mapsto Ax\\)</span>。</li><li>常见特殊矩阵：零矩阵、行（列）矩阵、方阵、对角矩阵、数量矩阵、单位矩阵、上（下）三角矩阵。</li><li>矩阵相等要求同型且对应元素全部相等。</li></ul>",
          "questions": [
            {
              "id": "ch02-s1-kp1-01",
              "chapter": 2,
              "section": 1,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "线性方程组有 $m$ 个方程、$n$ 个未知量，则其增广矩阵的阶数为（ ）。",
              "options": [
                "$m\\times n$",
                "$m\\times(n+1)$",
                "$(m+1)\\times n$",
                "$n\\times m$"
              ],
              "answer": [
                1
              ],
              "explanation": "增广矩阵是在系数矩阵右边增加常数项列，列数变为 $n+1$，故为 $m\\times(n+1)$。"
            },
            {
              "id": "ch02-s1-kp1-02",
              "chapter": 2,
              "section": 1,
              "kp": 1,
              "type": "fill",
              "difficulty": 1,
              "stem": "设 $Ax=b$ 中 $A$ 为 $2\\times3$ 矩阵，$b$ 为非零列向量，则 $b$ 的行数是 ____。",
              "answer": [
                "2"
              ],
              "explanation": "$A$ 是 $2\\times3$ 矩阵，$Ax$ 得到 $2$ 行 $1$ 列的列向量，因此 $b$ 必须是 $2$ 行 $1$ 列的列向量，行数为 $2$。"
            },
            {
              "id": "ch02-s1-kp2-01",
              "chapter": 2,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A$ 为 $3\\times4$ 矩阵，$E_3,E_4$ 分别为 $3$ 阶、$4$ 阶单位矩阵，则下列等式中错误的是（ ）。",
              "options": [
                "$E_3A=A$",
                "$AE_4=A$",
                "$E_3A=AE_4$",
                "$AE_3=A$"
              ],
              "answer": [
                3
              ],
              "explanation": "对 $m\\times n$ 矩阵 $A$，单位矩阵满足 $E_mA=A$、$AE_n=A$。这里 $A$ 是 $3\\times4$ 矩阵，所以应为 $E_3A=A$、$AE_4=A$，从而 $E_3A=AE_4=A$；而 $AE_3=A$ 不符合 $AE_n=A$ 中 $n$ 必须等于 $A$ 的列数 $4$。"
            },
            {
              "id": "ch02-s1-kp2-02",
              "chapter": 2,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "下列矩阵中，一定是方阵的是（ ）。",
              "options": [
                "行矩阵",
                "列矩阵",
                "单位矩阵",
                "$2\\times3$ 零矩阵"
              ],
              "answer": [
                2
              ],
              "explanation": "单位矩阵 $E_n$ 是 $n$ 阶方阵；行矩阵、列矩阵通常不是方阵，$2\\times3$ 零矩阵不是方阵。"
            }
          ],
          "source": "content/ch02/s01.md"
        },
        {
          "id": "ch02-s2",
          "num": 2,
          "title": "矩阵的运算",
          "pages": "p.29–39",
          "hours": 3,
          "kps": [
            {
              "idx": 1,
              "title": "加法与数乘",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "矩阵乘法",
              "anchor": "kp-2"
            },
            {
              "idx": 3,
              "title": "转置与方阵的行列式",
              "anchor": "kp-3"
            }
          ],
          "html": "<h1 class=\"md-h1\">2.2 矩阵的运算</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>熟练掌握矩阵加法、数乘、乘法和转置的计算</li><li>真正理解矩阵乘法“左行乘右列”的规则以及维度匹配条件</li><li>知道矩阵乘法一般不可交换、没有消去律、两个非零矩阵相乘可能为零矩阵</li><li>掌握转置的反序性质 <span class=\"math-inline\">\\((AB)^T=B^TA^T\\)</span> 和方阵行列式性质 <span class=\"math-inline\">\\(|AB|=|A||B|\\)</span></li></ul>\n<h2 class=\"md-h2\">先建立整体图像</h2>\n<p>矩阵是数表，但它的加法和数乘很自然：对应位置的数相加、每个数都乘同一个数。真正需要花时间理解的是<strong>矩阵乘法</strong>。</p>\n<p>普通的数相乘满足交换律 <span class=\"math-inline\">\\(2\\times3=3\\times2\\)</span>，但矩阵乘法一般<strong>不满足交换律</strong>：<span class=\"math-inline\">\\(AB\\ne BA\\)</span>。这不是故意刁难，而是因为矩阵乘法本质上对应两个变换的先后作用，而两个变换的先后顺序通常会影响结果。</p>\n<p>这一节先把运算规则练熟，再解释哪些规律成立、哪些不成立。</p>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>加法与数乘</h2>\n<h3 class=\"md-h3\">1. 同型矩阵才能相加</h3>\n<p>设 <span class=\"math-inline\">\\(A=(a_{ij})\\)</span> 和 <span class=\"math-inline\">\\(B=(b_{ij})\\)</span> 都是 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵（也就是形状完全相同），定义</p>\n<div class=\"math-display\">$$\nA+B=(a_{ij}+b_{ij}).\n$$</div>\n<p>意思是：对应位置上的元素相加，得到一个新的 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵。</p>\n<p>例如</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}1&amp;2\\\\3&amp;4\\end{pmatrix}\n+\n\\begin{pmatrix}5&amp;6\\\\7&amp;8\\end{pmatrix}\n=\n\\begin{pmatrix}1+5&amp;2+6\\\\3+7&amp;4+8\\end{pmatrix}\n=\n\\begin{pmatrix}6&amp;8\\\\10&amp;12\\end{pmatrix}.\n$$</div>\n<p>如果两个矩阵形状不同，例如一个是 <span class=\"math-inline\">\\(2\\times3\\)</span>、另一个是 <span class=\"math-inline\">\\(3\\times2\\)</span>，就不能相加，因为没有“对应位置”可以一一对应。</p>\n<h3 class=\"md-h3\">2. 数乘矩阵</h3>\n<p>设 <span class=\"math-inline\">\\(\\lambda\\)</span> 是一个数，<span class=\"math-inline\">\\(A=(a_{ij})\\)</span> 是 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵，定义</p>\n<div class=\"math-display\">$$\n\\lambda A=(\\lambda a_{ij}).\n$$</div>\n<p>意思是：矩阵的<strong>每一个元素</strong>都乘 <span class=\"math-inline\">\\(\\lambda\\)</span>。</p>\n<p>例如</p>\n<div class=\"math-display\">$$\n2\\begin{pmatrix}1&amp;2\\\\3&amp;4\\end{pmatrix}\n=\n\\begin{pmatrix}2&amp;4\\\\6&amp;8\\end{pmatrix}.\n$$</div>\n<p>注意区分：</p>\n<ul><li><span class=\"math-inline\">\\(\\lambda A\\)</span>：矩阵的每个元素都乘 <span class=\"math-inline\">\\(\\lambda\\)</span>；</li><li>行列式里“某一行乘 <span class=\"math-inline\">\\(\\lambda\\)</span>”：只改变行列式值的一个因子，其他行不动；</li><li>如果 <span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(n\\)</span> 阶方阵，那么 <span class=\"math-inline\">\\(|\\lambda A|=\\lambda^n|A|\\)</span>，因为<strong>每一行</strong>都提出了一个 <span class=\"math-inline\">\\(\\lambda\\)</span>，一共 <span class=\"math-inline\">\\(n\\)</span> 行。</li></ul>\n<h3 class=\"md-h3\">3. 加法与数乘的运算律</h3>\n<p>对同型矩阵 <span class=\"math-inline\">\\(A,B,C\\)</span> 和数 <span class=\"math-inline\">\\(\\lambda,\\mu\\)</span>，有：</p>\n<ul><li>交换律：<span class=\"math-inline\">\\(A+B=B+A\\)</span>；</li><li>结合律：<span class=\"math-inline\">\\((A+B)+C=A+(B+C)\\)</span>；</li><li>零矩阵：<span class=\"math-inline\">\\(A+O=A\\)</span>；</li><li>负矩阵：<span class=\"math-inline\">\\(A+(-A)=O\\)</span>，其中 <span class=\"math-inline\">\\(-A=(-1)A\\)</span>；</li><li>数乘结合律：<span class=\"math-inline\">\\(\\lambda(\\mu A)=(\\lambda\\mu)A\\)</span>；</li><li>数乘分配律：<span class=\"math-inline\">\\((\\lambda+\\mu)A=\\lambda A+\\mu A\\)</span>，<span class=\"math-inline\">\\(\\lambda(A+B)=\\lambda A+\\lambda B\\)</span>。</li></ul>\n<p>这些规律和普通数的加法、乘法几乎一样，所以通常不需要特别记忆，只要注意同型条件即可。</p>\n<h3 class=\"md-h3\">4. 例题：数乘与行列式</h3>\n<p>设</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}1&amp;2\\\\3&amp;4\\end{pmatrix}.\n$$</div>\n<p>求 <span class=\"math-inline\">\\(2A\\)</span> 和 <span class=\"math-inline\">\\(|2A|\\)</span>。</p>\n<p>矩阵数乘：</p>\n<div class=\"math-display\">$$\n2A=\\begin{pmatrix}2&amp;4\\\\6&amp;8\\end{pmatrix}.\n$$</div>\n<p><span class=\"math-inline\">\\(A\\)</span> 是二阶方阵，所以</p>\n<div class=\"math-display\">$$\n|2A|=2^2|A|=4\\times(1\\times4-2\\times3)=4\\times(-2)=-8.\n$$</div>\n<p>也可以直接算：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}2&amp;4\\\\6&amp;8\\end{vmatrix}=2\\times8-4\\times6=16-24=-8.\n$$</div>\n<p>两种结果一致。如果只提出一个 <span class=\"math-inline\">\\(2\\)</span> 写成 <span class=\"math-inline\">\\(2|A|=-4\\)</span>，那就错了，因为两行都乘了 <span class=\"math-inline\">\\(2\\)</span>，应该提出 <span class=\"math-inline\">\\(2^2\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>矩阵乘法</h2>\n<h3 class=\"md-h3\">1. 什么时候能相乘</h3>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(m\\times s\\)</span> 矩阵，<span class=\"math-inline\">\\(B\\)</span> 是 <span class=\"math-inline\">\\(s\\times n\\)</span> 矩阵，那么 <span class=\"math-inline\">\\(AB\\)</span> 才有定义，结果是一个 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵。</p>\n<p>也就是：</p>\n<blockquote><p><strong>左矩阵的列数 = 右矩阵的行数。</strong></p></blockquote>\n<p>这个相等的“中间维度” <span class=\"math-inline\">\\(s\\)</span> 必须在乘法过程中被消掉，剩下的 <span class=\"math-inline\">\\(m\\)</span>（来自左矩阵的行数）和 <span class=\"math-inline\">\\(n\\)</span>（来自右矩阵的列数）构成结果矩阵的形状。</p>\n<p>画成示意图：</p>\n<pre><code class=\"language-text\">A 的形状: m × s\nB 的形状:     s × n\n结果 AB:  m × n</code></pre>\n<p>例如：</p>\n<ul><li><span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(2\\times3\\)</span>，<span class=\"math-inline\">\\(B\\)</span> 是 <span class=\"math-inline\">\\(3\\times4\\)</span>，则 <span class=\"math-inline\">\\(AB\\)</span> 是 <span class=\"math-inline\">\\(2\\times4\\)</span>；</li><li><span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(3\\times2\\)</span>，<span class=\"math-inline\">\\(B\\)</span> 是 <span class=\"math-inline\">\\(2\\times5\\)</span>，则 <span class=\"math-inline\">\\(AB\\)</span> 是 <span class=\"math-inline\">\\(3\\times5\\)</span>；</li><li><span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(2\\times3\\)</span>，<span class=\"math-inline\">\\(B\\)</span> 是 <span class=\"math-inline\">\\(2\\times3\\)</span>，则 <span class=\"math-inline\">\\(AB\\)</span> 无定义（左列数 <span class=\"math-inline\">\\(3\\)</span> 不等于右行数 <span class=\"math-inline\">\\(2\\)</span>）。</li></ul>\n<h3 class=\"md-h3\">2. 乘积元素怎么算</h3>\n<p>设 <span class=\"math-inline\">\\(A=(a_{ij})\\)</span> 是 <span class=\"math-inline\">\\(m\\times s\\)</span>，<span class=\"math-inline\">\\(B=(b_{ij})\\)</span> 是 <span class=\"math-inline\">\\(s\\times n\\)</span>，则 <span class=\"math-inline\">\\(C=AB\\)</span> 是 <span class=\"math-inline\">\\(m\\times n\\)</span>，其第 <span class=\"math-inline\">\\(i\\)</span> 行第 <span class=\"math-inline\">\\(j\\)</span> 列的元素为</p>\n<div class=\"math-display\">$$\nc_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\\cdots+a_{is}b_{sj}\n=\\sum_{k=1}^{s}a_{ik}b_{kj}.\n$$</div>\n<p>读法：<strong>左边取第 <span class=\"math-inline\">\\(i\\)</span> 行，右边取第 <span class=\"math-inline\">\\(j\\)</span> 列；对应位置相乘，再全部相加。</strong></p>\n<p>这里有两个“对应”的概念：</p>\n<ul><li>左矩阵第 <span class=\"math-inline\">\\(i\\)</span> 行有 <span class=\"math-inline\">\\(s\\)</span> 个数：<span class=\"math-inline\">\\(a_{i1},\\dots,a_{is}\\)</span>；</li><li>右矩阵第 <span class=\"math-inline\">\\(j\\)</span> 列有 <span class=\"math-inline\">\\(s\\)</span> 个数：<span class=\"math-inline\">\\(b_{1j},\\dots,b_{sj}\\)</span>；</li><li>它们长度相同，可以对应相乘后相加，得到一个数 <span class=\"math-inline\">\\(c_{ij}\\)</span>。</li></ul>\n<h3 class=\"md-h3\">3. 一步步算一个矩阵乘法</h3>\n<p>设</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}\n1&amp;2&amp;3\\\\\n4&amp;5&amp;6\n\\end{pmatrix},\\qquad\nB=\\begin{pmatrix}\n7&amp;8\\\\\n9&amp;10\\\\\n11&amp;12\n\\end{pmatrix}.\n$$</div>\n<p><span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(2\\times3\\)</span>，<span class=\"math-inline\">\\(B\\)</span> 是 <span class=\"math-inline\">\\(3\\times2\\)</span>，内维都是 <span class=\"math-inline\">\\(3\\)</span>，所以 <span class=\"math-inline\">\\(AB\\)</span> 有定义，结果是 <span class=\"math-inline\">\\(2\\times2\\)</span> 矩阵。</p>\n<p>设</p>\n<div class=\"math-display\">$$\nAB=\\begin{pmatrix}c_{11}&amp;c_{12}\\\\c_{21}&amp;c_{22}\\end{pmatrix}.\n$$</div>\n<p><strong>算 <span class=\"math-inline\">\\(c_{11}\\)</span>：左第 1 行 × 右第 1 列</strong></p>\n<p>左边第 1 行是 <span class=\"math-inline\">\\((1,2,3)\\)</span>，右边第 1 列是 <span class=\"math-inline\">\\(\\begin{pmatrix}7\\\\9\\\\11\\end{pmatrix}\\)</span>：</p>\n<div class=\"math-display\">$$\nc_{11}=1\\times7+2\\times9+3\\times11=7+18+33=58.\n$$</div>\n<p><strong>算 <span class=\"math-inline\">\\(c_{12}\\)</span>：左第 1 行 × 右第 2 列</strong></p>\n<p>右边第 2 列是 <span class=\"math-inline\">\\(\\begin{pmatrix}8\\\\10\\\\12\\end{pmatrix}\\)</span>：</p>\n<div class=\"math-display\">$$\nc_{12}=1\\times8+2\\times10+3\\times12=8+20+36=64.\n$$</div>\n<p><strong>算 <span class=\"math-inline\">\\(c_{21}\\)</span>：左第 2 行 × 右第 1 列</strong></p>\n<p>左边第 2 行是 <span class=\"math-inline\">\\((4,5,6)\\)</span>：</p>\n<div class=\"math-display\">$$\nc_{21}=4\\times7+5\\times9+6\\times11=28+45+66=139.\n$$</div>\n<p><strong>算 <span class=\"math-inline\">\\(c_{22}\\)</span>：左第 2 行 × 右第 2 列</strong></p>\n<div class=\"math-display\">$$\nc_{22}=4\\times8+5\\times10+6\\times12=32+50+72=154.\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nAB=\\begin{pmatrix}\n58&amp;64\\\\\n139&amp;154\n\\end{pmatrix}.\n$$</div>\n<p>初学时建议把每一步的“左行 × 右列”写出来，比如：</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}c_{11}\\\\c_{12}\\end{pmatrix}\n=\n\\begin{pmatrix}\n1\\cdot7+2\\cdot9+3\\cdot11\\\\\n1\\cdot8+2\\cdot10+3\\cdot12\n\\end{pmatrix},\n$$</div>\n<p>熟练后再直接心算。</p>\n<h3 class=\"md-h3\">4. 矩阵乘法的另一种视角：列的组合</h3>\n<p>设 <span class=\"math-inline\">\\(B\\)</span> 的列向量依次为 <span class=\"math-inline\">\\(\\beta_1,\\beta_2,\\dots,\\beta_n\\)</span>，则</p>\n<div class=\"math-display\">$$\nAB=A(\\beta_1,\\beta_2,\\dots,\\beta_n)\n=(A\\beta_1,A\\beta_2,\\dots,A\\beta_n).\n$$</div>\n<p>也就是说：</p>\n<blockquote><p><span class=\"math-inline\">\\(AB\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列，等于 <span class=\"math-inline\">\\(A\\)</span> 乘以 <span class=\"math-inline\">\\(B\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列。</p></blockquote>\n<p>这从定义也能验证：<span class=\"math-inline\">\\(AB\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列的第 <span class=\"math-inline\">\\(i\\)</span> 个元素是左第 <span class=\"math-inline\">\\(i\\)</span> 行与右第 <span class=\"math-inline\">\\(j\\)</span> 列的对应元素乘积之和，正好就是 <span class=\"math-inline\">\\(A\\beta_j\\)</span> 的第 <span class=\"math-inline\">\\(i\\)</span> 个元素。</p>\n<p>这个视角在后面判断矩阵方程、求线性方程组的通解时很有用。类似地，<span class=\"math-inline\">\\(AB\\)</span> 的第 <span class=\"math-inline\">\\(i\\)</span> 行等于 <span class=\"math-inline\">\\(A\\)</span> 的第 <span class=\"math-inline\">\\(i\\)</span> 行乘以 <span class=\"math-inline\">\\(B\\)</span>。</p>\n<h3 class=\"md-h3\">5. 运算律：哪些成立</h3>\n<p>设乘法都有定义，则：</p>\n<ul><li>结合律：<span class=\"math-inline\">\\((AB)C=A(BC)\\)</span>；</li><li>分配律：<span class=\"math-inline\">\\(A(B+C)=AB+AC\\)</span>，<span class=\"math-inline\">\\((A+B)C=AC+BC\\)</span>；</li><li>单位矩阵：<span class=\"math-inline\">\\(E_mA=A\\)</span>，<span class=\"math-inline\">\\(AE_n=A\\)</span>；</li><li>数乘与乘法相容：<span class=\"math-inline\">\\(\\lambda(AB)=(\\lambda A)B=A(\\lambda B)\\)</span>。</li></ul>\n<p>结合律说明多个矩阵相乘时可以按顺序结合，但不能随意交换顺序。</p>\n<h3 class=\"md-h3\">6. 矩阵乘法不满足的规律</h3>\n<h4 class=\"md-h4\">（1）不满足交换律</h4>\n<p>一般</p>\n<div class=\"math-display\">$$\nAB\\ne BA.\n$$</div>\n<p>有时 <span class=\"math-inline\">\\(AB\\)</span> 有定义而 <span class=\"math-inline\">\\(BA\\)</span> 根本没有定义；有时两者都有定义但不相等。</p>\n<p>看一个具体例子：</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}1&amp;2\\\\3&amp;4\\end{pmatrix},\\qquad\nB=\\begin{pmatrix}0&amp;1\\\\1&amp;0\\end{pmatrix}.\n$$</div>\n<p>先算 <span class=\"math-inline\">\\(AB\\)</span>：</p>\n<div class=\"math-display\">$$\nAB=\\begin{pmatrix}\n1\\cdot0+2\\cdot1&amp;1\\cdot1+2\\cdot0\\\\\n3\\cdot0+4\\cdot1&amp;3\\cdot1+4\\cdot0\n\\end{pmatrix}\n=\\begin{pmatrix}2&amp;1\\\\4&amp;3\\end{pmatrix}.\n$$</div>\n<p>再算 <span class=\"math-inline\">\\(BA\\)</span>：</p>\n<div class=\"math-display\">$$\nBA=\\begin{pmatrix}\n0\\cdot1+1\\cdot3&amp;0\\cdot2+1\\cdot4\\\\\n1\\cdot1+0\\cdot3&amp;1\\cdot2+0\\cdot4\n\\end{pmatrix}\n=\\begin{pmatrix}3&amp;4\\\\1&amp;2\\end{pmatrix}.\n$$</div>\n<p>显然 <span class=\"math-inline\">\\(AB\\ne BA\\)</span>。</p>\n<p>从变换角度理解：<span class=\"math-inline\">\\(B\\)</span> 交换了两个坐标，<span class=\"math-inline\">\\(A\\)</span> 是另一个变换。先交换再作用 <span class=\"math-inline\">\\(A\\)</span>，和先作用 <span class=\"math-inline\">\\(A\\)</span> 再交换，结果一般不同。</p>\n<h4 class=\"md-h4\">（2）<span class=\"math-inline\">\\(AB=O\\)</span> 不能推出 <span class=\"math-inline\">\\(A=O\\)</span> 或 <span class=\"math-inline\">\\(B=O\\)</span></h4>\n<p>取</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}0&amp;1\\\\0&amp;0\\end{pmatrix},\\qquad\nB=\\begin{pmatrix}1&amp;0\\\\0&amp;0\\end{pmatrix}.\n$$</div>\n<p>计算</p>\n<div class=\"math-display\">$$\nAB=\\begin{pmatrix}\n0\\cdot1+1\\cdot0&amp;0\\cdot0+1\\cdot0\\\\\n0\\cdot1+0\\cdot0&amp;0\\cdot0+0\\cdot0\n\\end{pmatrix}\n=\\begin{pmatrix}0&amp;0\\\\0&amp;0\\end{pmatrix}=O.\n$$</div>\n<p>但 <span class=\"math-inline\">\\(A\\)</span> 和 <span class=\"math-inline\">\\(B\\)</span> 都不是零矩阵。这说明矩阵乘法中存在“零因子”：两个非零矩阵的乘积仍然可以是零矩阵。</p>\n<h4 class=\"md-h4\">（3）没有消去律</h4>\n<p>由 <span class=\"math-inline\">\\(AB=AC\\)</span> 且 <span class=\"math-inline\">\\(A\\ne O\\)</span>，不能推出 <span class=\"math-inline\">\\(B=C\\)</span>。例如取上面的 <span class=\"math-inline\">\\(A\\)</span> 和</p>\n<div class=\"math-display\">$$\nB=\\begin{pmatrix}1&amp;0\\\\0&amp;0\\end{pmatrix},\\qquad\nC=\\begin{pmatrix}1&amp;0\\\\0&amp;1\\end{pmatrix}.\n$$</div>\n<p>则 <span class=\"math-inline\">\\(AB=O\\)</span>，而 <span class=\"math-inline\">\\(AC\\)</span> 呢？</p>\n<div class=\"math-display\">$$\nAC=\\begin{pmatrix}0&amp;1\\\\0&amp;0\\end{pmatrix}\n\\begin{pmatrix}1&amp;0\\\\0&amp;1\\end{pmatrix}\n=\\begin{pmatrix}0&amp;1\\\\0&amp;0\\end{pmatrix}\\ne O,\n$$</div>\n<p>所以这个例子不满足 <span class=\"math-inline\">\\(AB=AC\\)</span>。换一个更直接的：</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}1&amp;0\\\\0&amp;0\\end{pmatrix},\\quad\nB=\\begin{pmatrix}1&amp;2\\\\3&amp;4\\end{pmatrix},\\quad\nC=\\begin{pmatrix}1&amp;2\\\\5&amp;6\\end{pmatrix}.\n$$</div>\n<div class=\"math-display\">$$\nAB=\\begin{pmatrix}1&amp;2\\\\0&amp;0\\end{pmatrix},\\qquad\nAC=\\begin{pmatrix}1&amp;2\\\\0&amp;0\\end{pmatrix},\n$$</div>\n<p>所以 <span class=\"math-inline\">\\(AB=AC\\)</span>，但 <span class=\"math-inline\">\\(B\\ne C\\)</span>，且 <span class=\"math-inline\">\\(A\\ne O\\)</span>。原因是 <span class=\"math-inline\">\\(A\\)</span> 把第二行“抹掉”了，<span class=\"math-inline\">\\(B\\)</span> 和 <span class=\"math-inline\">\\(C\\)</span> 的第二行差别看不见。</p>\n<p>只有当 <span class=\"math-inline\">\\(A\\)</span> 可逆时，才可以在等式两边同时左乘 <span class=\"math-inline\">\\(A^{-1}\\)</span> 消去 <span class=\"math-inline\">\\(A\\)</span>，这会在下一节讲。</p>\n<h3 class=\"md-h3\">7. 方阵的幂</h3>\n<p>若 <span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(n\\)</span> 阶方阵，定义</p>\n<div class=\"math-display\">$$\nA^k=\\underbrace{AA\\cdots A}_{k\\text{ 个 }A},\n\\qquad A^0=E.\n$$</div>\n<p>同底数幂的法则成立：</p>\n<div class=\"math-display\">$$\nA^mA^n=A^{m+n},\\qquad (A^m)^n=A^{mn},\n$$</div>\n<p>但因为 <span class=\"math-inline\">\\(AB\\ne BA\\)</span>，一般</p>\n<div class=\"math-display\">$$\n(A+B)^2\\ne A^2+2AB+B^2\n$$</div>\n<p>（除非 <span class=\"math-inline\">\\(AB=BA\\)</span>）。展开 <span class=\"math-inline\">\\((A+B)^2=A^2+AB+BA+B^2\\)</span>，中间的 <span class=\"math-inline\">\\(AB\\)</span> 和 <span class=\"math-inline\">\\(BA\\)</span> 不能合并成 <span class=\"math-inline\">\\(2AB\\)</span>。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>转置与方阵的行列式</h2>\n<h3 class=\"md-h3\">1. 转置矩阵</h3>\n<p>把 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵 <span class=\"math-inline\">\\(A\\)</span> 的行和列互换，得到一个 <span class=\"math-inline\">\\(n\\times m\\)</span> 矩阵，称为 <span class=\"math-inline\">\\(A\\)</span> 的<strong>转置矩阵</strong>，记作 <span class=\"math-inline\">\\(A^T\\)</span>。</p>\n<p>具体地说，若</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}\na_{11}&amp;a_{12}&amp;\\cdots&amp;a_{1n}\\\\\na_{21}&amp;a_{22}&amp;\\cdots&amp;a_{2n}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\na_{m1}&amp;a_{m2}&amp;\\cdots&amp;a_{mn}\n\\end{pmatrix},\n$$</div>\n<p>则</p>\n<div class=\"math-display\">$$\nA^T=\\begin{pmatrix}\na_{11}&amp;a_{21}&amp;\\cdots&amp;a_{m1}\\\\\na_{12}&amp;a_{22}&amp;\\cdots&amp;a_{m2}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\na_{1n}&amp;a_{2n}&amp;\\cdots&amp;a_{mn}\n\\end{pmatrix}.\n$$</div>\n<p>也就是说，<span class=\"math-inline\">\\(A^T\\)</span> 的第 <span class=\"math-inline\">\\(i\\)</span> 行第 <span class=\"math-inline\">\\(j\\)</span> 列是 <span class=\"math-inline\">\\(a_{ji}\\)</span>；原来的第 <span class=\"math-inline\">\\(i\\)</span> 行变成第 <span class=\"math-inline\">\\(i\\)</span> 列。</p>\n<p>例如</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}1&amp;2&amp;3\\\\4&amp;5&amp;6\\end{pmatrix}\n\\quad\\Longrightarrow\\quad\nA^T=\\begin{pmatrix}1&amp;4\\\\2&amp;5\\\\3&amp;6\\end{pmatrix}.\n$$</div>\n<h3 class=\"md-h3\">2. 转置的基本性质</h3>\n<p>对矩阵 <span class=\"math-inline\">\\(A,B\\)</span>（使运算有意义）和数 <span class=\"math-inline\">\\(\\lambda\\)</span>，有：</p>\n<div class=\"math-display\">$$\n(A^T)^T=A,\n$$</div>\n<div class=\"math-display\">$$\n(A+B)^T=A^T+B^T,\n$$</div>\n<div class=\"math-display\">$$\n(\\lambda A)^T=\\lambda A^T,\n$$</div>\n<div class=\"math-display\">$$\n(AB)^T=B^TA^T.\n$$</div>\n<p>前三条很直观：转置两次回到原矩阵；加法、数乘与转置可以交换顺序。最难记也最常考的是最后一条：<strong>乘积的转置，顺序要反过来！</strong></p>\n<p>为什么是 <span class=\"math-inline\">\\(B^TA^T\\)</span> 而不是 <span class=\"math-inline\">\\(A^TB^T\\)</span>？看维度就明白了。设 <span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(m\\times s\\)</span>，<span class=\"math-inline\">\\(B\\)</span> 是 <span class=\"math-inline\">\\(s\\times n\\)</span>，则 <span class=\"math-inline\">\\(AB\\)</span> 是 <span class=\"math-inline\">\\(m\\times n\\)</span>，转置后是 <span class=\"math-inline\">\\(n\\times m\\)</span>。而 <span class=\"math-inline\">\\(A^T\\)</span> 是 <span class=\"math-inline\">\\(s\\times m\\)</span>，<span class=\"math-inline\">\\(B^T\\)</span> 是 <span class=\"math-inline\">\\(n\\times s\\)</span>，<span class=\"math-inline\">\\(A^TB^T\\)</span> 内维分别为 <span class=\"math-inline\">\\(m\\)</span> 和 <span class=\"math-inline\">\\(n\\)</span>，不一定能乘；反过来 <span class=\"math-inline\">\\(B^TA^T\\)</span> 是 <span class=\"math-inline\">\\((n\\times s)(s\\times m)\\)</span>，内维都是 <span class=\"math-inline\">\\(s\\)</span>，结果是 <span class=\"math-inline\">\\(n\\times m\\)</span>，形状对得上。所以必须反序。</p>\n<p>用具体矩阵验证：</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}1&amp;2\\\\3&amp;4\\end{pmatrix},\\quad\nB=\\begin{pmatrix}5&amp;6\\\\7&amp;8\\end{pmatrix}.\n$$</div>\n<p>先算 <span class=\"math-inline\">\\(AB\\)</span>：</p>\n<div class=\"math-display\">$$\nAB=\\begin{pmatrix}19&amp;22\\\\43&amp;50\\end{pmatrix},\\qquad\n(AB)^T=\\begin{pmatrix}19&amp;43\\\\22&amp;50\\end{pmatrix}.\n$$</div>\n<p>再算 <span class=\"math-inline\">\\(B^TA^T\\)</span>：</p>\n<div class=\"math-display\">$$\nB^T=\\begin{pmatrix}5&amp;7\\\\6&amp;8\\end{pmatrix},\\quad\nA^T=\\begin{pmatrix}1&amp;3\\\\2&amp;4\\end{pmatrix},\n$$</div>\n<div class=\"math-display\">$$\nB^TA^T=\n\\begin{pmatrix}\n5\\cdot1+7\\cdot2&amp;5\\cdot3+7\\cdot4\\\\\n6\\cdot1+8\\cdot2&amp;6\\cdot3+8\\cdot4\n\\end{pmatrix}\n=\n\\begin{pmatrix}19&amp;43\\\\22&amp;50\\end{pmatrix}.\n$$</div>\n<p>确实等于 <span class=\"math-inline\">\\((AB)^T\\)</span>。</p>\n<h3 class=\"md-h3\">3. 方阵的行列式性质</h3>\n<p>对 <span class=\"math-inline\">\\(n\\)</span> 阶方阵 <span class=\"math-inline\">\\(A,B\\)</span>，有：</p>\n<div class=\"math-display\">$$\n|A^T|=|A|,\n$$</div>\n<div class=\"math-display\">$$\n|AB|=|A||B|,\n$$</div>\n<div class=\"math-display\">$$\n|\\lambda A|=\\lambda^n|A|.\n$$</div>\n<p>第一条其实就是第一章的“行列式转置不变”。第二条非常重要：<strong>乘积的行列式等于行列式的乘积</strong>。但要注意顺序无关，<span class=\"math-inline\">\\(|AB|=|A||B|=|B||A|=|BA|\\)</span>，这和矩阵本身 <span class=\"math-inline\">\\(AB\\ne BA\\)</span> 形成对比。</p>\n<p><strong>注意：<span class=\"math-inline\">\\(|A+B|\\)</span> 一般不等于 <span class=\"math-inline\">\\(|A|+|B|\\)</span>。</strong> 行列式对加法没有这样的分配律，不要自己编造。</p>\n<h3 class=\"md-h3\">4. 例题</h3>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(3\\)</span> 阶方阵，<span class=\"math-inline\">\\(|A|=2\\)</span>，求 <span class=\"math-inline\">\\(|A^TA|\\)</span>。</p>\n<p>由 <span class=\"math-inline\">\\(|AB|=|A||B|\\)</span> 和 <span class=\"math-inline\">\\(|A^T|=|A|\\)</span>，</p>\n<div class=\"math-display\">$$\n|A^TA|=|A^T||A|=|A|\\cdot|A|=2\\times2=4.\n$$</div>\n<p>再看一个例子：设 <span class=\"math-inline\">\\(A,B\\)</span> 为二阶段方阵，<span class=\"math-inline\">\\(|A|=3\\)</span>，<span class=\"math-inline\">\\(|B|=-2\\)</span>，求 <span class=\"math-inline\">\\(|AB^T|\\)</span> 和 <span class=\"math-inline\">\\(|2A|\\)</span>。</p>\n<div class=\"math-display\">$$\n|AB^T|=|A||B^T|=|A||B|=3\\times(-2)=-6,\n$$</div>\n<div class=\"math-display\">$$\n|2A|=2^2|A|=4\\times3=12.\n$$</div>\n<h3 class=\"md-h3\">5. 对称矩阵（拓展了解）</h3>\n<p>若方阵 <span class=\"math-inline\">\\(A\\)</span> 满足</p>\n<div class=\"math-display\">$$\nA^T=A,\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(A\\)</span> 为<strong>对称矩阵</strong>。例如</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}1&amp;2\\\\2&amp;3\\end{pmatrix}\n$$</div>\n<p>是对称矩阵。这个名称来自位置 <span class=\"math-inline\">\\((i,j)\\)</span> 和 <span class=\"math-inline\">\\((j,i)\\)</span> 的元素相等。</p>\n<p>若 <span class=\"math-inline\">\\(A^T=-A\\)</span>，则称 <span class=\"math-inline\">\\(A\\)</span> 为反对称矩阵；由此可知反对称矩阵的主对角线元素全为 <span class=\"math-inline\">\\(0\\)</span>。对称矩阵在第五章“实对称矩阵对角化”和二次型中非常重要。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>矩阵加法要求同型，乘法要求左列数等于右行数；两个条件不要混。</li><li><span class=\"math-inline\">\\(AB\\)</span> 与 <span class=\"math-inline\">\\(BA\\)</span> 都可能不相等，也可能有一个根本没有定义；不要随手交换两个矩阵的顺序。</li><li><span class=\"math-inline\">\\((AB)^T=B^TA^T\\)</span>，转置后顺序要反过来；不要写成 <span class=\"math-inline\">\\(A^TB^T\\)</span>。</li><li><span class=\"math-inline\">\\(AB=O\\)</span> 不能推出 <span class=\"math-inline\">\\(A=O\\)</span> 或 <span class=\"math-inline\">\\(B=O\\)</span>；<span class=\"math-inline\">\\(AB=AC\\)</span> 且 <span class=\"math-inline\">\\(A\\ne O\\)</span> 也不能推出 <span class=\"math-inline\">\\(B=C\\)</span>。</li><li><span class=\"math-inline\">\\(|AB|=|A||B|\\)</span> 对同阶方阵成立，但 <span class=\"math-inline\">\\(|A+B|\\ne|A|+|B|\\)</span>；<span class=\"math-inline\">\\(|kA|=k^n|A|\\)</span>，不是 <span class=\"math-inline\">\\(k|A|\\)</span>。</li><li><span class=\"math-inline\">\\((A+B)^2=A^2+AB+BA+B^2\\)</span>，不要写成 <span class=\"math-inline\">\\(A^2+2AB+B^2\\)</span>，除非已知 <span class=\"math-inline\">\\(AB=BA\\)</span>。</li><li>矩阵乘法的元素是“左行乘右列”，不要写成“左列乘右行”。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>加法、数乘：对应元素运算，要求同型。</li><li>乘法：<span class=\"math-inline\">\\(A_{m\\times s}B_{s\\times n}=C_{m\\times n}\\)</span>，<span class=\"math-inline\">\\(c_{ij}=\\sum_{k=1}^s a_{ik}b_{kj}\\)</span>。</li><li>运算律：结合律、分配律、单位矩阵成立；交换律、消去律一般不成立，非零矩阵乘积可能为 <span class=\"math-inline\">\\(O\\)</span>。</li><li>转置：<span class=\"math-inline\">\\((AB)^T=B^TA^T\\)</span>，其余三条性质较直观。</li><li>方阵行列式：<span class=\"math-inline\">\\(|AB|=|A||B|\\)</span>，<span class=\"math-inline\">\\(|A^T|=|A|\\)</span>，<span class=\"math-inline\">\\(|\\lambda A|=\\lambda^n|A|\\)</span>，但 <span class=\"math-inline\">\\(|A+B|\\ne|A|+|B|\\)</span>。</li></ul>",
          "questions": [
            {
              "id": "ch02-s2-kp2-01",
              "chapter": 2,
              "section": 2,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A$ 为 $2\\times3$ 矩阵，$B$ 为 $3\\times4$ 矩阵，则乘积 $AB$ 是（ ）矩阵。",
              "options": [
                "$2\\times4$",
                "$3\\times3$",
                "$4\\times2$",
                "$3\\times4$"
              ],
              "answer": [
                0
              ],
              "explanation": "$m\\times s$ 矩阵乘 $s\\times n$ 矩阵得 $m\\times n$ 矩阵，这里为 $2\\times4$ 矩阵。"
            },
            {
              "id": "ch02-s2-kp2-02",
              "chapter": 2,
              "section": 2,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，$B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$，则 $(AB)_{22}=$ ____。",
              "answer": [
                "3"
              ],
              "explanation": "$(AB)_{22}$ 等于 $A$ 的第 2 行 $(3,4)$ 与 $B$ 的第 2 列 $(1,0)^T$ 对应相乘求和：$3\\times1+4\\times0=3$。"
            },
            {
              "id": "ch02-s2-kp2-03",
              "chapter": 2,
              "section": 2,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $A,B$ 为同阶方阵，则下列结论正确的是（ ）。",
              "options": [
                "若 $AB=O$，则 $A=O$ 或 $B=O$",
                "$AB=BA$ 总成立",
                "若 $AB=O$，不能推出 $A=O$ 或 $B=O$",
                "$(AB)^2=A^2B^2$ 总成立"
              ],
              "answer": [
                2
              ],
              "explanation": "矩阵乘法有零因子：例如 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$，$AB=O$ 但 $A,B$ 均非零；矩阵乘法一般也不可交换，$(AB)^2=A^2B^2$ 也不一定成立。"
            },
            {
              "id": "ch02-s2-kp3-01",
              "chapter": 2,
              "section": 2,
              "kp": 3,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $A,B$ 均为 $3$ 阶方阵，$|A|=2$，$|B|=-3$，则 $|AB|=$ ____。",
              "answer": [
                "-6"
              ],
              "explanation": "方阵的行列式满足 $|AB|=|A||B|=2\\times(-3)=-6$。"
            },
            {
              "id": "ch02-s2-kp3-02",
              "chapter": 2,
              "section": 2,
              "kp": 3,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A,B$ 为同阶方阵，则下列等式一定成立的是（ ）。",
              "options": [
                "$(AB)^T=A^TB^T$",
                "$(AB)^T=B^TA^T$",
                "$(AB)^T=A^TB$",
                "$(AB)^T=BA$"
              ],
              "answer": [
                1
              ],
              "explanation": "转置反序：$(AB)^T=B^TA^T$；一般 $(AB)^T\\ne A^TB^T$，也不是 $A^TB$ 或 $BA$。"
            }
          ],
          "source": "content/ch02/s02.md"
        },
        {
          "id": "ch02-s3",
          "num": 3,
          "title": "逆矩阵",
          "pages": "p.39–44",
          "hours": 3,
          "kps": [
            {
              "idx": 1,
              "title": "逆矩阵的定义与可逆条件",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "逆矩阵的性质",
              "anchor": "kp-2"
            },
            {
              "idx": 3,
              "title": "解矩阵方程",
              "anchor": "kp-3"
            }
          ],
          "html": "<h1 class=\"md-h1\">2.3 逆矩阵</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解逆矩阵是“矩阵版的倒数”，知道它什么时候存在、为什么唯一</li><li>理解 <span class=\"math-inline\">\\(A\\)</span> 可逆的充分必要条件是 <span class=\"math-inline\">\\(|A|\\ne 0\\)</span></li><li>会用伴随矩阵公式求逆矩阵，熟练使用二阶矩阵的求逆公式</li><li>掌握逆矩阵的运算性质，会解 <span class=\"math-inline\">\\(AX=B\\)</span>、<span class=\"math-inline\">\\(XA=B\\)</span>、<span class=\"math-inline\">\\(AXB=C\\)</span> 型矩阵方程</li></ul>\n<h2 class=\"md-h2\">为什么需要逆矩阵</h2>\n<p>在普通数里，如果 <span class=\"math-inline\">\\(2x=6\\)</span>，两边同时乘 <span class=\"math-inline\">\\(2\\)</span> 的倒数 <span class=\"math-inline\">\\(\\frac12\\)</span>，得到 <span class=\"math-inline\">\\(x=3\\)</span>。</p>\n<p>对于矩阵方程 <span class=\"math-inline\">\\(Ax=b\\)</span>，我们也想做类似的事：两边同时“乘 <span class=\"math-inline\">\\(A\\)</span> 的倒数”，把 <span class=\"math-inline\">\\(x\\)</span> 解出来。这就是<strong>逆矩阵</strong>的想法。</p>\n<p>不过矩阵不是数，所以要先解决两个问题：</p>\n<ol><li>什么叫“矩阵的倒数”？——必须满足什么条件？</li><li>什么样的矩阵有“倒数”？</li></ol>\n<p>这一节就围绕这两个问题展开。</p>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>逆矩阵的定义与可逆条件</h2>\n<h3 class=\"md-h3\">1. 定义</h3>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(n\\)</span> 阶方阵。如果存在一个 <span class=\"math-inline\">\\(n\\)</span> 阶方阵 <span class=\"math-inline\">\\(B\\)</span>，使得</p>\n<div class=\"math-display\">$$\nAB=BA=E,\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(A\\)</span> 是<strong>可逆矩阵</strong>（或非奇异矩阵），称 <span class=\"math-inline\">\\(B\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的<strong>逆矩阵</strong>，记作</p>\n<div class=\"math-display\">$$\nB=A^{-1}.\n$$</div>\n<p>这里有几个要点：</p>\n<ul><li>只有<strong>方阵</strong>才谈逆矩阵；非方阵没有“同阶逆矩阵”的概念。</li><li>定义中同时要求 <span class=\"math-inline\">\\(AB=E\\)</span> 和 <span class=\"math-inline\">\\(BA=E\\)</span>。不过对于方阵，只要 <span class=\"math-inline\">\\(AB=E\\)</span> 就能推出 <span class=\"math-inline\">\\(BA=E\\)</span>；初学时可以先按定义同时检查。</li><li><span class=\"math-inline\">\\(E\\)</span> 是单位矩阵，作用相当于数 <span class=\"math-inline\">\\(1\\)</span>。</li><li>如果 <span class=\"math-inline\">\\(A\\)</span> 可逆，逆矩阵是<strong>唯一</strong>的。</li></ul>\n<p><strong>唯一性证明：</strong> 假设 <span class=\"math-inline\">\\(B\\)</span> 和 <span class=\"math-inline\">\\(C\\)</span> 都是 <span class=\"math-inline\">\\(A\\)</span> 的逆矩阵，那么</p>\n<div class=\"math-display\">$$\nAB=BA=E,\\qquad AC=CA=E.\n$$</div>\n<p>于是</p>\n<div class=\"math-display\">$$\nB=BE=B(AC)=(BA)C=EC=C.\n$$</div>\n<p>所以逆矩阵只有一个，以后直接说“<span class=\"math-inline\">\\(A\\)</span> 的逆矩阵 <span class=\"math-inline\">\\(A^{-1}\\)</span>”即可。</p>\n<h3 class=\"md-h3\">2. 哪些矩阵可逆</h3>\n<p><strong>定理</strong>：<span class=\"math-inline\">\\(n\\)</span> 阶方阵 <span class=\"math-inline\">\\(A\\)</span> 可逆的充分必要条件是</p>\n<div class=\"math-display\">$$\n|A|\\ne 0.\n$$</div>\n<p>并且当 <span class=\"math-inline\">\\(A\\)</span> 可逆时，</p>\n<div class=\"math-display\">$$\nA^{-1}=\\frac{1}{|A|}A^*,\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(A^*\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的<strong>伴随矩阵</strong>（下面马上定义）。</p>\n<p>我们先用二阶矩阵直观理解一下为什么是“行列式非零”。</p>\n<p>设 <span class=\"math-inline\">\\(A=\\begin{pmatrix}a&amp;b\\\\c&amp;d\\end{pmatrix}\\)</span>，如果 <span class=\"math-inline\">\\(ad-bc\\ne0\\)</span>，就能直接构造出逆矩阵（后面给出公式）。如果 <span class=\"math-inline\">\\(ad-bc=0\\)</span>，那么两行成比例，矩阵会把某些不同的非零向量映成零向量，信息“被压掉”了，不可能恢复原状，所以不可逆。</p>\n<p>高维情形同样如此：<span class=\"math-inline\">\\(Ax=b\\)</span> 要有唯一解，系数行列式必须非零，这正是第一章克拉默法则的条件。等到第三章学完秩以后，还会从多个角度再解释这件事。</p>\n<h3 class=\"md-h3\">3. 伴随矩阵</h3>\n<p>设 <span class=\"math-inline\">\\(A=(a_{ij})\\)</span> 是 <span class=\"math-inline\">\\(n\\)</span> 阶方阵，<span class=\"math-inline\">\\(A_{ij}\\)</span> 是元素 <span class=\"math-inline\">\\(a_{ij}\\)</span> 的代数余子式（第一章学过的 <span class=\"math-inline\">\\((-1)^{i+j}M_{ij}\\)</span>）。定义<strong>伴随矩阵</strong></p>\n<div class=\"math-display\">$$\nA^*=\n\\begin{pmatrix}\nA_{11}&amp;A_{21}&amp;\\cdots&amp;A_{n1}\\\\\nA_{12}&amp;A_{22}&amp;\\cdots&amp;A_{n2}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\nA_{1n}&amp;A_{2n}&amp;\\cdots&amp;A_{nn}\n\\end{pmatrix}.\n$$</div>\n<p>一定要看清楚：<strong>伴随矩阵的第 <span class=\"math-inline\">\\(i\\)</span> 行第 <span class=\"math-inline\">\\(j\\)</span> 列是 <span class=\"math-inline\">\\(A_{ji}\\)</span>，下标是转置过的。</strong></p>\n<p>换句话说，先把所有代数余子式按原来的位置排成</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}\nA_{11}&amp;A_{12}&amp;\\cdots&amp;A_{1n}\\\\\nA_{21}&amp;A_{22}&amp;\\cdots&amp;A_{2n}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\nA_{n1}&amp;A_{n2}&amp;\\cdots&amp;A_{nn}\n\\end{pmatrix},\n$$</div>\n<p>再把这个矩阵<strong>转置</strong>，才得到 <span class=\"math-inline\">\\(A^*\\)</span>。</p>\n<h3 class=\"md-h3\">4. 为什么 <span class=\"math-inline\">\\(AA^*=|A|E\\)</span></h3>\n<p>以 <span class=\"math-inline\">\\(n=3\\)</span> 为例（一般 <span class=\"math-inline\">\\(n\\)</span> 同理），考虑 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(A^*\\)</span> 的乘积。</p>\n<p><span class=\"math-inline\">\\(AA^*\\)</span> 的第 <span class=\"math-inline\">\\(i\\)</span> 行第 <span class=\"math-inline\">\\(j\\)</span> 列元素，是 <span class=\"math-inline\">\\(A\\)</span> 的第 <span class=\"math-inline\">\\(i\\)</span> 行与 <span class=\"math-inline\">\\(A^*\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列的对应乘积之和。而 <span class=\"math-inline\">\\(A^*\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列是</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}\nA_{j1}\\\\A_{j2}\\\\\\vdots\\\\A_{jn}\n\\end{pmatrix}\n$$</div>\n<p>（因为 <span class=\"math-inline\">\\(A^*\\)</span> 进行了转置），所以有：</p>\n<ul><li>当 <span class=\"math-inline\">\\(j=i\\)</span> 时，这个和是</li></ul>\n<div class=\"math-display\">$$\n  a_{i1}A_{i1}+a_{i2}A_{i2}+\\cdots+a_{in}A_{in}=|A|,\n  $$</div>\n<p>  这正是第一章“按第 <span class=\"math-inline\">\\(i\\)</span> 行展开”的公式；</p>\n<ul><li>当 <span class=\"math-inline\">\\(j\\ne i\\)</span> 时，这个和是</li></ul>\n<div class=\"math-display\">$$\n  a_{i1}A_{j1}+a_{i2}A_{j2}+\\cdots+a_{in}A_{jn}=0,\n  $$</div>\n<p>  因为这是“第 <span class=\"math-inline\">\\(i\\)</span> 行元素乘第 <span class=\"math-inline\">\\(j\\)</span> 行代数余子式”，由第一章的异行余子式推论，结果为 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p>所以</p>\n<div class=\"math-display\">$$\nAA^*=\n\\begin{pmatrix}\n|A|&amp;0&amp;\\cdots&amp;0\\\\\n0&amp;|A|&amp;\\cdots&amp;0\\\\\n\\vdots&amp;\\vdots&amp;\\ddots&amp;\\vdots\\\\\n0&amp;0&amp;\\cdots&amp;|A|\n\\end{pmatrix}\n=|A|E.\n$$</div>\n<p>同理可证 <span class=\"math-inline\">\\(A^*A=|A|E\\)</span>。</p>\n<p>如果 <span class=\"math-inline\">\\(|A|\\ne0\\)</span>，两边除以 <span class=\"math-inline\">\\(|A|\\)</span>，得到</p>\n<div class=\"math-display\">$$\nA\\left(\\frac{1}{|A|}A^*\\right)=E,\n\\qquad\n\\left(\\frac{1}{|A|}A^*\\right)A=E.\n$$</div>\n<p>所以 <span class=\"math-inline\">\\(A\\)</span> 可逆，并且</p>\n<div class=\"math-display\">$$\nA^{-1}=\\frac{1}{|A|}A^*.\n$$</div>\n<p>反过来，如果 <span class=\"math-inline\">\\(A\\)</span> 可逆，即存在 <span class=\"math-inline\">\\(B\\)</span> 使 <span class=\"math-inline\">\\(AB=E\\)</span>，两边取行列式：</p>\n<div class=\"math-display\">$$\n|A||B|=|AB|=|E|=1.\n$$</div>\n<p>因此 <span class=\"math-inline\">\\(|A|\\ne0\\)</span>。这就完整证明了“可逆 <span class=\"math-inline\">\\(\\iff |A|\\ne0\\)</span>”。</p>\n<h3 class=\"md-h3\">5. 二阶矩阵的求逆公式</h3>\n<p>设</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}a&amp;b\\\\c&amp;d\\end{pmatrix},\\qquad |A|=ad-bc\\ne0.\n$$</div>\n<p>对二阶矩阵，代数余子式为</p>\n<div class=\"math-display\">$$\nA_{11}=d,\\quad A_{12}=-c,\\quad A_{21}=-b,\\quad A_{22}=a,\n$$</div>\n<p>所以伴随矩阵</p>\n<div class=\"math-display\">$$\nA^*=\\begin{pmatrix}A_{11}&amp;A_{21}\\\\A_{12}&amp;A_{22}\\end{pmatrix}\n=\\begin{pmatrix}d&amp;-b\\\\-c&amp;a\\end{pmatrix}.\n$$</div>\n<p>因此</p>\n<div class=\"math-display\">$$\nA^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&amp;-b\\\\-c&amp;a\\end{pmatrix}.\n$$</div>\n<p>口诀：<strong>主对角线交换，副对角线变号，再除以行列式。</strong></p>\n<p>注意：</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}a&amp;b\\\\c&amp;d\\end{pmatrix}^{-1}\n=\\frac{1}{ad-bc}\\begin{pmatrix}d&amp;-b\\\\-c&amp;a\\end{pmatrix}.\n$$</div>\n<p>不要写成 <span class=\"math-inline\">\\(\\begin{pmatrix}d&amp;-c\\\\-b&amp;a\\end{pmatrix}\\)</span>，位置也不对。</p>\n<h3 class=\"md-h3\">6. 例题 1：二阶矩阵求逆</h3>\n<p>求</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}2&amp;1\\\\1&amp;1\\end{pmatrix}\n$$</div>\n<p>的逆矩阵。</p>\n<p><strong>第一步：算行列式。</strong></p>\n<div class=\"math-display\">$$\n|A|=2\\times1-1\\times1=1.\n$$</div>\n<p>因为 <span class=\"math-inline\">\\(|A|=1\\ne0\\)</span>，所以 <span class=\"math-inline\">\\(A\\)</span> 可逆。</p>\n<p><strong>第二步：套二阶公式。</strong></p>\n<p>主对角线 <span class=\"math-inline\">\\(2,1\\)</span> 交换，副对角线 <span class=\"math-inline\">\\(1,1\\)</span> 变号，除以 <span class=\"math-inline\">\\(1\\)</span>：</p>\n<div class=\"math-display\">$$\nA^{-1}=\\frac{1}{1}\n\\begin{pmatrix}1&amp;-1\\\\-1&amp;2\\end{pmatrix}\n=\n\\begin{pmatrix}1&amp;-1\\\\-1&amp;2\\end{pmatrix}.\n$$</div>\n<p><strong>第三步：乘法验证。</strong></p>\n<div class=\"math-display\">$$\nAA^{-1}=\n\\begin{pmatrix}2&amp;1\\\\1&amp;1\\end{pmatrix}\n\\begin{pmatrix}1&amp;-1\\\\-1&amp;2\\end{pmatrix}\n=\n\\begin{pmatrix}\n2\\cdot1+1\\cdot(-1)&amp;2\\cdot(-1)+1\\cdot2\\\\\n1\\cdot1+1\\cdot(-1)&amp;1\\cdot(-1)+1\\cdot2\n\\end{pmatrix}\n=\n\\begin{pmatrix}1&amp;0\\\\0&amp;1\\end{pmatrix}=E.\n$$</div>\n<p>验证通过，说明结果正确。</p>\n<h3 class=\"md-h3\">7. 例题 2：用伴随矩阵求三阶矩阵的逆</h3>\n<p>求</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}\n1&amp;2&amp;3\\\\\n0&amp;1&amp;4\\\\\n5&amp;6&amp;0\n\\end{pmatrix}\n$$</div>\n<p>的逆矩阵。</p>\n<p><strong>第一步：算行列式。</strong></p>\n<p>按第一行展开：</p>\n<div class=\"math-display\">$$\n|A|=\n1\\cdot\\begin{vmatrix}1&amp;4\\\\6&amp;0\\end{vmatrix}\n-2\\cdot\\begin{vmatrix}0&amp;4\\\\5&amp;0\\end{vmatrix}\n+3\\cdot\\begin{vmatrix}0&amp;1\\\\5&amp;6\\end{vmatrix}.\n$$</div>\n<p>分别计算：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;4\\\\6&amp;0\\end{vmatrix}=1\\cdot0-4\\cdot6=-24,\n$$</div>\n<div class=\"math-display\">$$\n\\begin{vmatrix}0&amp;4\\\\5&amp;0\\end{vmatrix}=0\\cdot0-4\\cdot5=-20,\n$$</div>\n<div class=\"math-display\">$$\n\\begin{vmatrix}0&amp;1\\\\5&amp;6\\end{vmatrix}=0\\cdot6-1\\cdot5=-5.\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\n|A|=1\\cdot(-24)-2\\cdot(-20)+3\\cdot(-5)=-24+40-15=1.\n$$</div>\n<p><span class=\"math-inline\">\\(|A|=1\\ne0\\)</span>，<span class=\"math-inline\">\\(A\\)</span> 可逆。</p>\n<p><strong>第二步：求所有代数余子式。</strong></p>\n<p>按定义 <span class=\"math-inline\">\\(A_{ij}=(-1)^{i+j}M_{ij}\\)</span>，逐个算：</p>\n<ul><li><span class=\"math-inline\">\\(A_{11}=(-1)^2\\begin{vmatrix}1&amp;4\\\\6&amp;0\\end{vmatrix}=-24\\)</span>；</li><li><span class=\"math-inline\">\\(A_{12}=(-1)^3\\begin{vmatrix}0&amp;4\\\\5&amp;0\\end{vmatrix}=-(-20)=20\\)</span>；</li><li><span class=\"math-inline\">\\(A_{13}=(-1)^4\\begin{vmatrix}0&amp;1\\\\5&amp;6\\end{vmatrix}=-5\\)</span>；</li><li><span class=\"math-inline\">\\(A_{21}=(-1)^3\\begin{vmatrix}2&amp;3\\\\6&amp;0\\end{vmatrix}=-(0-18)=18\\)</span>；</li><li><span class=\"math-inline\">\\(A_{22}=(-1)^4\\begin{vmatrix}1&amp;3\\\\5&amp;0\\end{vmatrix}=0-15=-15\\)</span>；</li><li><span class=\"math-inline\">\\(A_{23}=(-1)^5\\begin{vmatrix}1&amp;2\\\\5&amp;6\\end{vmatrix}=-(6-10)=4\\)</span>；</li><li><span class=\"math-inline\">\\(A_{31}=(-1)^4\\begin{vmatrix}2&amp;3\\\\1&amp;4\\end{vmatrix}=8-3=5\\)</span>；</li><li><span class=\"math-inline\">\\(A_{32}=(-1)^5\\begin{vmatrix}1&amp;3\\\\0&amp;4\\end{vmatrix}=-(4-0)=-4\\)</span>；</li><li><span class=\"math-inline\">\\(A_{33}=(-1)^6\\begin{vmatrix}1&amp;2\\\\0&amp;1\\end{vmatrix}=1-0=1\\)</span>。</li></ul>\n<p><strong>第三步：把这些代数余子式先按原位置排，再转置得到伴随矩阵。</strong></p>\n<p>原位置排成的矩阵是</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}\n-24&amp;20&amp;-5\\\\\n18&amp;-15&amp;4\\\\\n5&amp;-4&amp;1\n\\end{pmatrix}.\n$$</div>\n<p>转置后：</p>\n<div class=\"math-display\">$$\nA^*=\n\\begin{pmatrix}\n-24&amp;18&amp;5\\\\\n20&amp;-15&amp;-4\\\\\n-5&amp;4&amp;1\n\\end{pmatrix}.\n$$</div>\n<p><strong>第四步：除以 <span class=\"math-inline\">\\(|A|=1\\)</span>。</strong></p>\n<div class=\"math-display\">$$\nA^{-1}=\\frac{1}{1}A^*=\n\\begin{pmatrix}\n-24&amp;18&amp;5\\\\\n20&amp;-15&amp;-4\\\\\n-5&amp;4&amp;1\n\\end{pmatrix}.\n$$</div>\n<p><strong>第五步：验证。</strong></p>\n<p>乘以原矩阵：</p>\n<div class=\"math-display\">$$\nAA^{-1}=\n\\begin{pmatrix}\n1&amp;2&amp;3\\\\\n0&amp;1&amp;4\\\\\n5&amp;6&amp;0\n\\end{pmatrix}\n\\begin{pmatrix}\n-24&amp;18&amp;5\\\\\n20&amp;-15&amp;-4\\\\\n-5&amp;4&amp;1\n\\end{pmatrix}.\n$$</div>\n<p>第一行第一列：</p>\n<div class=\"math-display\">$$\n1\\cdot(-24)+2\\cdot20+3\\cdot(-5)=-24+40-15=1.\n$$</div>\n<p>第一行第二列：</p>\n<div class=\"math-display\">$$\n1\\cdot18+2\\cdot(-15)+3\\cdot4=18-30+12=0.\n$$</div>\n<p>其余位置同样可验证，最终得到单位矩阵。</p>\n<p>三阶伴随矩阵方法计算量较大，但它的作用不仅是求逆，更重要的是理论意义（例如证明 <span class=\"math-inline\">\\(AA^*=|A|E\\)</span>）。实际计算三阶以上逆矩阵时，第三章会学用初等行变换 <span class=\"math-inline\">\\((A\\mid E)\\to(E\\mid A^{-1})\\)</span>，通常更快更稳。</p>\n<h3 class=\"md-h3\">8. 例题 3：判断矩阵是否可逆</h3>\n<p>设</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}1&amp;2\\\\2&amp;4\\end{pmatrix}.\n$$</div>\n<p>计算</p>\n<div class=\"math-display\">$$\n|A|=1\\times4-2\\times2=4-4=0.\n$$</div>\n<p>所以 <span class=\"math-inline\">\\(A\\)</span> <strong>不可逆</strong>。实际上第二行是第一行的 <span class=\"math-inline\">\\(2\\)</span> 倍，矩阵的行列式为零，两行成比例。</p>\n<p>再看</p>\n<div class=\"math-display\">$$\nB=\\begin{pmatrix}1&amp;2&amp;3\\\\2&amp;4&amp;6\\\\0&amp;1&amp;1\\end{pmatrix}.\n$$</div>\n<p>第二行是第一行的 <span class=\"math-inline\">\\(2\\)</span> 倍，所以 <span class=\"math-inline\">\\(|B|=0\\)</span>，<span class=\"math-inline\">\\(B\\)</span> 不可逆。不需要真的去求代数余子式。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>逆矩阵的性质</h2>\n<p>设 <span class=\"math-inline\">\\(A,B\\)</span> 是同阶可逆矩阵，<span class=\"math-inline\">\\(\\lambda\\ne0\\)</span>，则：</p>\n<h3 class=\"md-h3\">1. 逆的逆</h3>\n<div class=\"math-display\">$$\n(A^{-1})^{-1}=A.\n$$</div>\n<p>因为 <span class=\"math-inline\">\\(A^{-1}\\)</span> 的逆就是 <span class=\"math-inline\">\\(A\\)</span>：<span class=\"math-inline\">\\(A^{-1}A=AA^{-1}=E\\)</span>。</p>\n<h3 class=\"md-h3\">2. 数乘的逆</h3>\n<div class=\"math-display\">$$\n(\\lambda A)^{-1}=\\lambda^{-1}A^{-1}=\\frac{1}{\\lambda}A^{-1}.\n$$</div>\n<p>验证：</p>\n<div class=\"math-display\">$$\n(\\lambda A)\\left(\\frac{1}{\\lambda}A^{-1}\\right)=\\lambda\\cdot\\frac{1}{\\lambda}AA^{-1}=E.\n$$</div>\n<p>因为 <span class=\"math-inline\">\\(\\lambda\\ne0\\)</span> 才能取倒数，所以要求 <span class=\"math-inline\">\\(\\lambda\\ne0\\)</span>。</p>\n<h3 class=\"md-h3\">3. 乘积的逆：顺序反转</h3>\n<div class=\"math-display\">$$\n(AB)^{-1}=B^{-1}A^{-1}.\n$$</div>\n<p><strong>顺序一定要反过来！</strong></p>\n<p>验证：</p>\n<div class=\"math-display\">$$\n(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AEA^{-1}=AA^{-1}=E.\n$$</div>\n<p>如果写成 <span class=\"math-inline\">\\(A^{-1}B^{-1}\\)</span>，乘法顺序不对，一般不等于 <span class=\"math-inline\">\\(E\\)</span>。</p>\n<p>一般地，</p>\n<div class=\"math-display\">$$\n(A_1A_2\\cdots A_s)^{-1}=A_s^{-1}\\cdots A_2^{-1}A_1^{-1}.\n$$</div>\n<h3 class=\"md-h3\">4. 转置的逆</h3>\n<div class=\"math-display\">$$\n(A^T)^{-1}=(A^{-1})^T.\n$$</div>\n<p>也就是说，“先转置再求逆”和“先求逆再转置”结果一样。验证：</p>\n<div class=\"math-display\">$$\nA^T(A^{-1})^T=(A^{-1}A)^T=E^T=E,\n$$</div>\n<p>这里用了 <span class=\"math-inline\">\\((AB)^T=B^TA^T\\)</span>。</p>\n<h3 class=\"md-h3\">5. 行列式的逆</h3>\n<div class=\"math-display\">$$\n|A^{-1}|=|A|^{-1}=\\frac{1}{|A|}.\n$$</div>\n<p>因为 <span class=\"math-inline\">\\(AA^{-1}=E\\)</span>，两边取行列式：</p>\n<div class=\"math-display\">$$\n|A||A^{-1}|=|E|=1.\n$$</div>\n<h3 class=\"md-h3\">6. 注意：和的逆不等于逆的和</h3>\n<p>一般地，</p>\n<div class=\"math-display\">$$\n(A+B)^{-1}\\ne A^{-1}+B^{-1}.\n$$</div>\n<p>甚至 <span class=\"math-inline\">\\(A+B\\)</span> 可能根本不可逆。不要把求逆分配进去。</p>\n<h3 class=\"md-h3\">7. 例题：利用性质求行列式</h3>\n<p>设 <span class=\"math-inline\">\\(A,B\\)</span> 为三阶可逆矩阵，<span class=\"math-inline\">\\(|A|=2\\)</span>，<span class=\"math-inline\">\\(|B|=-3\\)</span>，求 <span class=\"math-inline\">\\(|(AB)^{-1}|\\)</span>。</p>\n<p>方法一：先算 <span class=\"math-inline\">\\(AB\\)</span> 的行列式，再取倒数：</p>\n<div class=\"math-display\">$$\n|AB|=|A||B|=2\\times(-3)=-6,\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\n|(AB)^{-1}|=\\frac{1}{|AB|}=-\\frac16.\n$$</div>\n<p>方法二：用反序性质：</p>\n<div class=\"math-display\">$$\n|(AB)^{-1}|=|B^{-1}A^{-1}|=|B^{-1}||A^{-1}|\n=\\frac{1}{|B|}\\cdot\\frac{1}{|A|}\n=\\frac{1}{-3}\\cdot\\frac{1}{2}=-\\frac16.\n$$</div>\n<p>结果一致。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>解矩阵方程</h2>\n<p>矩阵方程和普通一元一次方程的求解思路类似，但要特别注意是<strong>左乘</strong>还是<strong>右乘</strong>，因为矩阵乘法不能交换。</p>\n<h3 class=\"md-h3\">1. 三种基本类型</h3>\n<p>设 <span class=\"math-inline\">\\(A,B\\)</span> 可逆，则：</p>\n<h4 class=\"md-h4\">（1）<span class=\"math-inline\">\\(AX=B\\)</span></h4>\n<p>两边同时<strong>左乘</strong> <span class=\"math-inline\">\\(A^{-1}\\)</span>：</p>\n<div class=\"math-display\">$$\nA^{-1}(AX)=A^{-1}B\n\\Longrightarrow (A^{-1}A)X=A^{-1}B\n\\Longrightarrow EX=A^{-1}B\n\\Longrightarrow X=A^{-1}B.\n$$</div>\n<p>注意 <span class=\"math-inline\">\\(A^{-1}\\)</span> 必须写在左边。如果写成 <span class=\"math-inline\">\\(X=BA^{-1}\\)</span>，一般不成立，因为 <span class=\"math-inline\">\\(AX\\)</span> 中 <span class=\"math-inline\">\\(A\\)</span> 在左边。</p>\n<h4 class=\"md-h4\">（2）<span class=\"math-inline\">\\(XA=B\\)</span></h4>\n<p>两边同时<strong>右乘</strong> <span class=\"math-inline\">\\(A^{-1}\\)</span>：</p>\n<div class=\"math-display\">$$\n(XA)A^{-1}=BA^{-1}\n\\Longrightarrow X(AA^{-1})=BA^{-1}\n\\Longrightarrow XE=BA^{-1}\n\\Longrightarrow X=BA^{-1}.\n$$</div>\n<h4 class=\"md-h4\">（3）<span class=\"math-inline\">\\(AXB=C\\)</span></h4>\n<p>先左乘 <span class=\"math-inline\">\\(A^{-1}\\)</span>：</p>\n<div class=\"math-display\">$$\nA^{-1}AXB=A^{-1}C\n\\Longrightarrow XB=A^{-1}C.\n$$</div>\n<p>再右乘 <span class=\"math-inline\">\\(B^{-1}\\)</span>：</p>\n<div class=\"math-display\">$$\nXBB^{-1}=A^{-1}CB^{-1}\n\\Longrightarrow X=A^{-1}CB^{-1}.\n$$</div>\n<p>记忆方法：想消掉未知矩阵 <span class=\"math-inline\">\\(X\\)</span> 左边的 <span class=\"math-inline\">\\(A\\)</span>，就在<strong>所有项左边</strong>乘 <span class=\"math-inline\">\\(A^{-1}\\)</span>；想消掉 <span class=\"math-inline\">\\(X\\)</span> 右边的 <span class=\"math-inline\">\\(B\\)</span>，就在<strong>所有项右边</strong>乘 <span class=\"math-inline\">\\(B^{-1}\\)</span>。</p>\n<h3 class=\"md-h3\">2. 例题 1：解 <span class=\"math-inline\">\\(AX=B\\)</span></h3>\n<p>设</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix},\\qquad\nB=\\begin{pmatrix}2&amp;0\\\\1&amp;1\\end{pmatrix},\n$$</div>\n<p>解矩阵方程 <span class=\"math-inline\">\\(AX=B\\)</span>。</p>\n<p><strong>第一步：求 <span class=\"math-inline\">\\(A^{-1}\\)</span>。</strong></p>\n<p><span class=\"math-inline\">\\(|A|=1\\times1-2\\times0=1\\)</span>，所以</p>\n<div class=\"math-display\">$$\nA^{-1}=\\frac{1}{1}\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix}\n=\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix}.\n$$</div>\n<p><strong>第二步：计算 <span class=\"math-inline\">\\(X=A^{-1}B\\)</span>。</strong></p>\n<div class=\"math-display\">$$\nX=\n\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix}\n\\begin{pmatrix}2&amp;0\\\\1&amp;1\\end{pmatrix}\n=\n\\begin{pmatrix}\n1\\cdot2+(-2)\\cdot1&amp;1\\cdot0+(-2)\\cdot1\\\\\n0\\cdot2+1\\cdot1&amp;0\\cdot0+1\\cdot1\n\\end{pmatrix}\n=\n\\begin{pmatrix}\n0&amp;-2\\\\\n1&amp;1\n\\end{pmatrix}.\n$$</div>\n<p><strong>第三步：验证。</strong></p>\n<div class=\"math-display\">$$\nAX=\n\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix}\n\\begin{pmatrix}0&amp;-2\\\\1&amp;1\\end{pmatrix}\n=\n\\begin{pmatrix}\n1\\cdot0+2\\cdot1&amp;1\\cdot(-2)+2\\cdot1\\\\\n0\\cdot0+1\\cdot1&amp;0\\cdot(-2)+1\\cdot1\n\\end{pmatrix}\n=\n\\begin{pmatrix}2&amp;0\\\\1&amp;1\\end{pmatrix}=B.\n$$</div>\n<h3 class=\"md-h3\">3. 例题 2：解 <span class=\"math-inline\">\\(XA=B\\)</span></h3>\n<p>用上面同样的 <span class=\"math-inline\">\\(A,B\\)</span>，解 <span class=\"math-inline\">\\(XA=B\\)</span>。</p>\n<p>此时 <span class=\"math-inline\">\\(A\\)</span> 在 <span class=\"math-inline\">\\(X\\)</span> 的右边，所以</p>\n<div class=\"math-display\">$$\nX=BA^{-1}.\n$$</div>\n<p>计算：</p>\n<div class=\"math-display\">$$\nX=\n\\begin{pmatrix}2&amp;0\\\\1&amp;1\\end{pmatrix}\n\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix}\n=\n\\begin{pmatrix}\n2\\cdot1+0\\cdot0&amp;2\\cdot(-2)+0\\cdot1\\\\\n1\\cdot1+1\\cdot0&amp;1\\cdot(-2)+1\\cdot1\n\\end{pmatrix}\n=\n\\begin{pmatrix}\n2&amp;-4\\\\\n1&amp;-1\n\\end{pmatrix}.\n$$</div>\n<p>验证：</p>\n<div class=\"math-display\">$$\nXA=\n\\begin{pmatrix}2&amp;-4\\\\1&amp;-1\\end{pmatrix}\n\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix}\n=\n\\begin{pmatrix}\n2\\cdot1+(-4)\\cdot0&amp;2\\cdot2+(-4)\\cdot1\\\\\n1\\cdot1+(-1)\\cdot0&amp;1\\cdot2+(-1)\\cdot1\n\\end{pmatrix}\n=\n\\begin{pmatrix}2&amp;0\\\\1&amp;1\\end{pmatrix}=B.\n$$</div>\n<p>对比一下：<span class=\"math-inline\">\\(AX=B\\)</span> 的解是 <span class=\"math-inline\">\\(A^{-1}B\\)</span>，<span class=\"math-inline\">\\(XA=B\\)</span> 的解是 <span class=\"math-inline\">\\(BA^{-1}\\)</span>，两者一般不同。</p>\n<h3 class=\"md-h3\">4. 遇到不可逆矩阵怎么办</h3>\n<p>上面的公式都要求 <span class=\"math-inline\">\\(A\\)</span> 或 <span class=\"math-inline\">\\(B\\)</span> 可逆。如果矩阵不可逆，矩阵方程可能无解，也可能有无穷多解，需要像解线性方程组一样讨论。第三章会用初等变换和秩系统处理。</p>\n<p>例如 <span class=\"math-inline\">\\(AX=O\\)</span>：只要 <span class=\"math-inline\">\\(A\\)</span> 可逆，两边左乘 <span class=\"math-inline\">\\(A^{-1}\\)</span> 就得到 <span class=\"math-inline\">\\(X=O\\)</span>；如果 <span class=\"math-inline\">\\(A\\)</span> 不可逆，则可能有非零矩阵 <span class=\"math-inline\">\\(X\\)</span> 满足 <span class=\"math-inline\">\\(AX=O\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>只有方阵才有逆矩阵；判断可逆先看是不是方阵，再算行列式。</li><li><span class=\"math-inline\">\\(A\\)</span> 可逆 <span class=\"math-inline\">\\(\\iff |A|\\ne0\\)</span>；<span class=\"math-inline\">\\(|A|=0\\)</span> 时 <span class=\"math-inline\">\\(A\\)</span> 不可逆，不要写 <span class=\"math-inline\">\\(A^{-1}\\)</span>。</li><li>伴随矩阵 <span class=\"math-inline\">\\(A^*\\)</span> 的元素是代数余子式<strong>转置</strong>排列：<span class=\"math-inline\">\\((A^*)_{ij}=A_{ji}\\)</span>。</li><li>二阶公式：<span class=\"math-inline\">\\(\\begin{pmatrix}a&amp;b\\\\c&amp;d\\end{pmatrix}^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&amp;-b\\\\-c&amp;a\\end{pmatrix}\\)</span>，副对角线要变号，位置不要写错。</li><li><span class=\"math-inline\">\\((AB)^{-1}=B^{-1}A^{-1}\\)</span>，乘积求逆反序；<span class=\"math-inline\">\\((A+B)^{-1}\\ne A^{-1}+B^{-1}\\)</span>。</li><li>解 <span class=\"math-inline\">\\(AX=B\\)</span> 时左乘 <span class=\"math-inline\">\\(A^{-1}\\)</span>，解 <span class=\"math-inline\">\\(XA=B\\)</span> 时右乘 <span class=\"math-inline\">\\(A^{-1}\\)</span>；矩阵乘法不可交换，左右不能混。</li><li>求逆前先算行列式确认非零，避免对一个不可逆矩阵“求逆”。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>逆矩阵定义：<span class=\"math-inline\">\\(AB=BA=E\\)</span>，记 <span class=\"math-inline\">\\(B=A^{-1}\\)</span>；逆矩阵唯一。</li><li><span class=\"math-inline\">\\(A\\)</span> 可逆 <span class=\"math-inline\">\\(\\iff |A|\\ne0\\)</span>，且 <span class=\"math-inline\">\\(A^{-1}=\\dfrac{1}{|A|}A^*\\)</span>。</li><li>二阶求逆：主对调、副变号、除以行列式。</li><li>性质：<span class=\"math-inline\">\\((A^{-1})^{-1}=A\\)</span>，<span class=\"math-inline\">\\((\\lambda A)^{-1}=\\lambda^{-1}A^{-1}\\)</span>，<span class=\"math-inline\">\\((AB)^{-1}=B^{-1}A^{-1}\\)</span>，<span class=\"math-inline\">\\((A^T)^{-1}=(A^{-1})^T\\)</span>，<span class=\"math-inline\">\\(|A^{-1}|=|A|^{-1}\\)</span>。</li><li>矩阵方程：<span class=\"math-inline\">\\(AX=B\\Rightarrow X=A^{-1}B\\)</span>；<span class=\"math-inline\">\\(XA=B\\Rightarrow X=BA^{-1}\\)</span>；<span class=\"math-inline\">\\(AXB=C\\Rightarrow X=A^{-1}CB^{-1}\\)</span>。</li></ul>",
          "questions": [
            {
              "id": "ch02-s3-kp1-01",
              "chapter": 2,
              "section": 3,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "方阵 $A$ 可逆的充分必要条件是（ ）。",
              "options": [
                "$|A|\\ne0$",
                "$|A|=0$",
                "$A$ 的某一行全为零",
                "$A$ 为对角矩阵"
              ],
              "answer": [
                0
              ],
              "explanation": "定理：$n$ 阶方阵 $A$ 可逆 $\\iff |A|\\ne0$。"
            },
            {
              "id": "ch02-s3-kp2-01",
              "chapter": 2,
              "section": 3,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$，则 $A^{-1}=$（ ）。",
              "options": [
                "$\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$",
                "$\\begin{pmatrix}2&-1\\\\-1&1\\end{pmatrix}$",
                "$\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$",
                "$\\begin{pmatrix}-1&1\\\\1&-2\\end{pmatrix}$"
              ],
              "answer": [
                0
              ],
              "explanation": "$|A|=2\\times1-1\\times1=1$，由二阶求逆公式 $A^{-1}=\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$。"
            },
            {
              "id": "ch02-s3-kp2-02",
              "chapter": 2,
              "section": 3,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$，则 $(A^{-1})_{12}=$ ____。",
              "answer": [
                "-2"
              ],
              "explanation": "$|A|=1$，二阶求逆得 $A^{-1}=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}$，故右上角元素为 $-2$。"
            },
            {
              "id": "ch02-s3-kp3-01",
              "chapter": 2,
              "section": 3,
              "kp": 3,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A,B$ 为同阶可逆矩阵，则 $(AB)^{-1}=$（ ）。",
              "options": [
                "$A^{-1}B^{-1}$",
                "$B^{-1}A^{-1}$",
                "$BA^{-1}$",
                "$A^{-1}B$"
              ],
              "answer": [
                1
              ],
              "explanation": "乘积的逆等于逆的乘积且顺序反转：$(AB)^{-1}=B^{-1}A^{-1}$。"
            },
            {
              "id": "ch02-s3-kp3-02",
              "chapter": 2,
              "section": 3,
              "kp": 3,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $A$ 为 $3$ 阶可逆矩阵，$|A|=2$，则 $|A^{-1}|=$ ____。",
              "answer": [
                "1/2",
                "0.5"
              ],
              "explanation": "$|A^{-1}|=|A|^{-1}=\\frac12$。"
            },
            {
              "id": "ch02-s3-kp3-03",
              "chapter": 2,
              "section": 3,
              "kp": 3,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A$ 为可逆矩阵，且 $AX=B$，则 $X=$（ ）。",
              "options": [
                "$A^{-1}B$",
                "$BA^{-1}$",
                "$AB^{-1}$",
                "$B^{-1}A$"
              ],
              "answer": [
                0
              ],
              "explanation": "两边左乘 $A^{-1}$：$X=A^{-1}B$。"
            }
          ],
          "source": "content/ch02/s03.md"
        },
        {
          "id": "ch02-s4",
          "num": 4,
          "title": "克拉默法则",
          "pages": "p.44–46",
          "hours": 1.5,
          "kps": [
            {
              "idx": 1,
              "title": "克拉默法则",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "齐次方程组的判定与克拉默法则的局限",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">2.4 克拉默法则</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>准确掌握克拉默法则的适用条件和结论</li><li>会用行列式解“方程个数 = 未知量个数”且系数行列式非零的线性方程组</li><li>知道齐次线性方程组有非零解的充要条件</li><li>了解克拉默法则的局限：它不是通用的解方程组方法</li></ul>\n<h2 class=\"md-h2\">从 1.1 节的二元情形说起</h2>\n<p>在第一章的第 1 节，我们已经从二元方程组消元得到：</p>\n<div class=\"math-display\">$$\n\\begin{cases}\na_{11}x_1+a_{12}x_2=b_1,\\\\\na_{21}x_1+a_{22}x_2=b_2\n\\end{cases}\n$$</div>\n<p>当 <span class=\"math-inline\">\\(D=\\begin{vmatrix}a_{11}&amp;a_{12}\\\\a_{21}&amp;a_{22}\\end{vmatrix}\\ne0\\)</span> 时，</p>\n<div class=\"math-display\">$$\nx_1=\\frac{D_1}{D},\\qquad x_2=\\frac{D_2}{D},\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(D_1\\)</span> 是把第一列换成常数项，<span class=\"math-inline\">\\(D_2\\)</span> 是把第二列换成常数项。</p>\n<p>这一节把同样的规律推广到 <span class=\"math-inline\">\\(n\\)</span> 个方程、<span class=\"math-inline\">\\(n\\)</span> 个未知量的情形。这个结论叫做<strong>克拉默法则</strong>（Cramer 法则）。</p>\n<p>注意：这里有两个限制条件：</p>\n<ol><li><strong>方程个数必须等于未知量个数</strong>，也就是系数矩阵必须是方阵；</li><li><strong>系数行列式必须非零</strong>，即 <span class=\"math-inline\">\\(|A|\\ne0\\)</span>。</li></ol>\n<p>如果这两个条件有一个不满足，就不能直接套用克拉默法则。</p>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>克拉默法则</h2>\n<h3 class=\"md-h3\">1. 定理的完整表述</h3>\n<p>设含有 <span class=\"math-inline\">\\(n\\)</span> 个未知量、<span class=\"math-inline\">\\(n\\)</span> 个方程的线性方程组为</p>\n<div class=\"math-display\">$$\n\\begin{cases}\na_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n=b_1,\\\\\na_{21}x_1+a_{22}x_2+\\cdots+a_{2n}x_n=b_2,\\\\\n\\qquad\\cdots\\cdots\\\\\na_{n1}x_1+a_{n2}x_2+\\cdots+a_{nn}x_n=b_n.\n\\end{cases}\n$$</div>\n<p>记系数矩阵为 <span class=\"math-inline\">\\(A\\)</span>，系数行列式为</p>\n<div class=\"math-display\">$$\nD=|A|=\n\\begin{vmatrix}\na_{11}&amp;a_{12}&amp;\\cdots&amp;a_{1n}\\\\\na_{21}&amp;a_{22}&amp;\\cdots&amp;a_{2n}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\na_{n1}&amp;a_{n2}&amp;\\cdots&amp;a_{nn}\n\\end{vmatrix}.\n$$</div>\n<p>如果 <span class=\"math-inline\">\\(D\\ne0\\)</span>，那么该方程组有唯一解，且解为</p>\n<div class=\"math-display\">$$\nx_1=\\frac{D_1}{D},\\quad\nx_2=\\frac{D_2}{D},\\quad\n\\cdots,\\quad\nx_n=\\frac{D_n}{D}.\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(D_j\\)</span>（<span class=\"math-inline\">\\(j=1,2,\\dots,n\\)</span>）是用常数项列</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}b_1\\\\b_2\\\\\\vdots\\\\b_n\\end{pmatrix}\n$$</div>\n<p>替换 <span class=\"math-inline\">\\(D\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列后得到的 <span class=\"math-inline\">\\(n\\)</span> 阶行列式。</p>\n<p><strong>一句口诀：</strong></p>\n<blockquote><p>分母都是系数行列式 <span class=\"math-inline\">\\(D\\)</span>；分子 <span class=\"math-inline\">\\(D_j\\)</span> 是“把第 <span class=\"math-inline\">\\(j\\)</span> 列换成常数项”得到的行列式。</p></blockquote>\n<h3 class=\"md-h3\">2. 怎么理解这个法则</h3>\n<p>可以从两个角度看：</p>\n<p><strong>（1）它和第一章消元公式一致。</strong></p>\n<p><span class=\"math-inline\">\\(n=2\\)</span> 时，<span class=\"math-inline\">\\(D_1\\)</span> 就是替换第一列，<span class=\"math-inline\">\\(D_2\\)</span> 就是替换第二列，和 1.1 节完全一样。<span class=\"math-inline\">\\(n=3\\)</span>、<span class=\"math-inline\">\\(n=4\\)</span> 只是把同一个思想推广到更高阶。</p>\n<p><strong>（2）它和逆矩阵有关系。</strong></p>\n<p>如果 <span class=\"math-inline\">\\(A\\)</span> 可逆，方程组 <span class=\"math-inline\">\\(Ax=b\\)</span> 的解为</p>\n<div class=\"math-display\">$$\nx=A^{-1}b=\\frac{1}{|A|}A^*b.\n$$</div>\n<p>而 <span class=\"math-inline\">\\(A^*b\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 个分量，恰好可以整理成 <span class=\"math-inline\">\\(D_j\\)</span>。所以克拉默法则也可以看成“用伴随矩阵求逆后解方程”的分量形式。</p>\n<p>学习阶段，先把它当作一个定理来用，同时理解它的证明思路来自行列式展开；到第四章、第五章还会从不同角度遇到它。</p>\n<h3 class=\"md-h3\">3. 例题 1：二元方程组</h3>\n<p>解</p>\n<div class=\"math-display\">$$\n\\begin{cases}\nx_1+x_2=3,\\\\\n2x_1-x_2=0.\n\\end{cases}\n$$</div>\n<p><strong>第一步：写出系数行列式并计算。</strong></p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}1&amp;1\\\\2&amp;-1\\end{vmatrix}=1\\cdot(-1)-1\\cdot2=-1-2=-3.\n$$</div>\n<p><span class=\"math-inline\">\\(D=-3\\ne0\\)</span>，可以用克拉默法则。</p>\n<p><strong>第二步：把第一列换成常数项，算 <span class=\"math-inline\">\\(D_1\\)</span>。</strong></p>\n<p>常数项列是 <span class=\"math-inline\">\\(\\begin{pmatrix}3\\\\0\\end{pmatrix}\\)</span>。原系数行列式第一列是 <span class=\"math-inline\">\\(\\begin{pmatrix}1\\\\2\\end{pmatrix}\\)</span>，换成 <span class=\"math-inline\">\\(\\begin{pmatrix}3\\\\0\\end{pmatrix}\\)</span>：</p>\n<div class=\"math-display\">$$\nD_1=\\begin{vmatrix}3&amp;1\\\\0&amp;-1\\end{vmatrix}=3\\cdot(-1)-1\\cdot0=-3.\n$$</div>\n<p><strong>第三步：把第二列换成常数项，算 <span class=\"math-inline\">\\(D_2\\)</span>。</strong></p>\n<div class=\"math-display\">$$\nD_2=\\begin{vmatrix}1&amp;3\\\\2&amp;0\\end{vmatrix}=1\\cdot0-3\\cdot2=-6.\n$$</div>\n<p><strong>第四步：求 <span class=\"math-inline\">\\(x_1,x_2\\)</span>。</strong></p>\n<div class=\"math-display\">$$\nx_1=\\frac{D_1}{D}=\\frac{-3}{-3}=1,\n\\qquad\nx_2=\\frac{D_2}{D}=\\frac{-6}{-3}=2.\n$$</div>\n<p><strong>第五步：代回检查。</strong></p>\n<ul><li><span class=\"math-inline\">\\(x_1+x_2=1+2=3\\)</span>，成立；</li><li><span class=\"math-inline\">\\(2x_1-x_2=2-2=0\\)</span>，成立。</li></ul>\n<p>所以解为 <span class=\"math-inline\">\\(x_1=1,\\ x_2=2\\)</span>。</p>\n<h3 class=\"md-h3\">4. 例题 2：三元方程组</h3>\n<p>解</p>\n<div class=\"math-display\">$$\n\\begin{cases}\nx_1+2x_2+3x_3=6,\\\\\n2x_1-x_2+x_3=1,\\\\\nx_1+x_2-x_3=2.\n\\end{cases}\n$$</div>\n<p><strong>第一步：算系数行列式 <span class=\"math-inline\">\\(D\\)</span>。</strong></p>\n<div class=\"math-display\">$$\nD=\n\\begin{vmatrix}\n1&amp;2&amp;3\\\\\n2&amp;-1&amp;1\\\\\n1&amp;1&amp;-1\n\\end{vmatrix}.\n$$</div>\n<p>按第一行展开：</p>\n<div class=\"math-display\">$$\nD=1\\cdot\\begin{vmatrix}-1&amp;1\\\\1&amp;-1\\end{vmatrix}\n-2\\cdot\\begin{vmatrix}2&amp;1\\\\1&amp;-1\\end{vmatrix}\n+3\\cdot\\begin{vmatrix}2&amp;-1\\\\1&amp;1\\end{vmatrix}.\n$$</div>\n<p>分别算：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}-1&amp;1\\\\1&amp;-1\\end{vmatrix}=(-1)(-1)-1\\cdot1=1-1=0,\n$$</div>\n<div class=\"math-display\">$$\n\\begin{vmatrix}2&amp;1\\\\1&amp;-1\\end{vmatrix}=2(-1)-1\\cdot1=-2-1=-3,\n$$</div>\n<div class=\"math-display\">$$\n\\begin{vmatrix}2&amp;-1\\\\1&amp;1\\end{vmatrix}=2\\cdot1-(-1)\\cdot1=2+1=3.\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nD=1\\cdot0-2\\cdot(-3)+3\\cdot3=0+6+9=15.\n$$</div>\n<p><span class=\"math-inline\">\\(D=15\\ne0\\)</span>，方程组有唯一解。</p>\n<p><strong>第二步：算 <span class=\"math-inline\">\\(D_1\\)</span>（把第一列换成常数项 <span class=\"math-inline\">\\((6,1,2)^T\\)</span>）。</strong></p>\n<div class=\"math-display\">$$\nD_1=\n\\begin{vmatrix}\n6&amp;2&amp;3\\\\\n1&amp;-1&amp;1\\\\\n2&amp;1&amp;-1\n\\end{vmatrix}.\n$$</div>\n<p>按第一行展开：</p>\n<div class=\"math-display\">$$\nD_1=6\\begin{vmatrix}-1&amp;1\\\\1&amp;-1\\end{vmatrix}\n-2\\begin{vmatrix}1&amp;1\\\\2&amp;-1\\end{vmatrix}\n+3\\begin{vmatrix}1&amp;-1\\\\2&amp;1\\end{vmatrix}.\n$$</div>\n<p>分别算：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}-1&amp;1\\\\1&amp;-1\\end{vmatrix}=0,\n$$</div>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;1\\\\2&amp;-1\\end{vmatrix}=1(-1)-1\\cdot2=-1-2=-3,\n$$</div>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;-1\\\\2&amp;1\\end{vmatrix}=1\\cdot1-(-1)\\cdot2=1+2=3.\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nD_1=6\\cdot0-2\\cdot(-3)+3\\cdot3=0+6+9=15.\n$$</div>\n<p><strong>第三步：算 <span class=\"math-inline\">\\(D_2\\)</span>（把第二列换成常数项）。</strong></p>\n<div class=\"math-display\">$$\nD_2=\n\\begin{vmatrix}\n1&amp;6&amp;3\\\\\n2&amp;1&amp;1\\\\\n1&amp;2&amp;-1\n\\end{vmatrix}.\n$$</div>\n<p>按第一行展开：</p>\n<div class=\"math-display\">$$\nD_2=1\\begin{vmatrix}1&amp;1\\\\2&amp;-1\\end{vmatrix}\n-6\\begin{vmatrix}2&amp;1\\\\1&amp;-1\\end{vmatrix}\n+3\\begin{vmatrix}2&amp;1\\\\1&amp;2\\end{vmatrix}.\n$$</div>\n<p>分别算：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;1\\\\2&amp;-1\\end{vmatrix}=-1-2=-3,\n$$</div>\n<div class=\"math-display\">$$\n\\begin{vmatrix}2&amp;1\\\\1&amp;-1\\end{vmatrix}=-2-1=-3,\n$$</div>\n<div class=\"math-display\">$$\n\\begin{vmatrix}2&amp;1\\\\1&amp;2\\end{vmatrix}=4-1=3.\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nD_2=1\\cdot(-3)-6\\cdot(-3)+3\\cdot3=-3+18+9=24.\n$$</div>\n<p><strong>第四步：算 <span class=\"math-inline\">\\(D_3\\)</span>（把第三列换成常数项）。</strong></p>\n<div class=\"math-display\">$$\nD_3=\n\\begin{vmatrix}\n1&amp;2&amp;6\\\\\n2&amp;-1&amp;1\\\\\n1&amp;1&amp;2\n\\end{vmatrix}.\n$$</div>\n<p>按第一行展开：</p>\n<div class=\"math-display\">$$\nD_3=1\\begin{vmatrix}-1&amp;1\\\\1&amp;2\\end{vmatrix}\n-2\\begin{vmatrix}2&amp;1\\\\1&amp;2\\end{vmatrix}\n+6\\begin{vmatrix}2&amp;-1\\\\1&amp;1\\end{vmatrix}.\n$$</div>\n<p>分别算：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}-1&amp;1\\\\1&amp;2\\end{vmatrix}=-2-1=-3,\n$$</div>\n<div class=\"math-display\">$$\n\\begin{vmatrix}2&amp;1\\\\1&amp;2\\end{vmatrix}=4-1=3,\n$$</div>\n<div class=\"math-display\">$$\n\\begin{vmatrix}2&amp;-1\\\\1&amp;1\\end{vmatrix}=2+1=3.\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nD_3=1\\cdot(-3)-2\\cdot3+6\\cdot3=-3-6+18=9.\n$$</div>\n<p><strong>第五步：求 <span class=\"math-inline\">\\(x_1,x_2,x_3\\)</span>。</strong></p>\n<div class=\"math-display\">$$\nx_1=\\frac{D_1}{D}=\\frac{15}{15}=1,\n$$</div>\n<div class=\"math-display\">$$\nx_2=\\frac{D_2}{D}=\\frac{24}{15}=\\frac85,\n$$</div>\n<div class=\"math-display\">$$\nx_3=\\frac{D_3}{D}=\\frac{9}{15}=\\frac35.\n$$</div>\n<p><strong>第六步：代回检查。</strong></p>\n<ul><li>第一个方程：<span class=\"math-inline\">\\(1+2\\cdot\\frac85+3\\cdot\\frac35=1+\\frac{16}{5}+\\frac95=\\frac{5+16+9}{5}=\\frac{30}{5}=6\\)</span>，成立；</li><li>第二个方程：<span class=\"math-inline\">\\(2\\cdot1-\\frac85+\\frac35=2-\\frac55=1\\)</span>，成立；</li><li>第三个方程：<span class=\"math-inline\">\\(1+\\frac85-\\frac35=1+\\frac55=2\\)</span>，成立。</li></ul>\n<p>所以解为</p>\n<div class=\"math-display\">$$\nx_1=1,\\quad x_2=\\frac85,\\quad x_3=\\frac35.\n$$</div>\n<h3 class=\"md-h3\">5. 计算 <span class=\"math-inline\">\\(D_j\\)</span> 时的注意事项</h3>\n<ul><li><span class=\"math-inline\">\\(D_1\\)</span> 是替换<strong>第一列</strong>，<span class=\"math-inline\">\\(D_2\\)</span> 是替换<strong>第二列</strong>，依此类推；不要替换成行。</li><li>每次只用常数项列替换一列，其他列保持原样。</li><li>算完 <span class=\"math-inline\">\\(D\\)</span> 后先判断 <span class=\"math-inline\">\\(D\\)</span> 是否为零；只有 <span class=\"math-inline\">\\(D\\ne0\\)</span> 才能用公式 <span class=\"math-inline\">\\(x_i=D_i/D\\)</span>。</li><li>阶数较高时，直接展开 <span class=\"math-inline\">\\(n+1\\)</span> 个 <span class=\"math-inline\">\\(n\\)</span> 阶行列式工作量很大；这时应优先用后面的高斯消元法。</li></ul>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>齐次方程组的判定与克拉默法则的局限</h2>\n<h3 class=\"md-h3\">1. 齐次线性方程组</h3>\n<p><strong>齐次</strong>是指所有常数项都等于 <span class=\"math-inline\">\\(0\\)</span>，即</p>\n<div class=\"math-display\">$$\nAx=0.\n$$</div>\n<p>显然 <span class=\"math-inline\">\\(x=0\\)</span>（零向量）永远是一个解，称为<strong>零解</strong>。问题是：除了零解，还有没有其他解？</p>\n<p>对 <span class=\"math-inline\">\\(n\\)</span> 个方程、<span class=\"math-inline\">\\(n\\)</span> 个未知量的齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span>：</p>\n<ul><li>如果 <span class=\"math-inline\">\\(|A|\\ne0\\)</span>，由克拉默法则，<span class=\"math-inline\">\\(x_i=\\frac{0}{|A|}=0\\)</span>，所以只有零解；</li><li>如果 <span class=\"math-inline\">\\(|A|=0\\)</span>，方程组除零解外还有非零解；事实上解集包含零向量且对加法、数乘封闭，一定有无穷多个解。</li></ul>\n<p>因此有重要结论：</p>\n<blockquote><p><strong><span class=\"math-inline\">\\(n\\)</span> 元齐次线性方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 有非零解的充分必要条件是 <span class=\"math-inline\">\\(|A|=0\\)</span>。</strong></p></blockquote>\n<p>也就是：</p>\n<div class=\"math-display\">$$\nAx=0\\text{ 只有零解}\\iff |A|\\ne0,\n$$</div>\n<div class=\"math-display\">$$\nAx=0\\text{ 有非零解}\\iff |A|=0.\n$$</div>\n<p>这里 <span class=\"math-inline\">\\(A\\)</span> 必须是 <span class=\"math-inline\">\\(n\\times n\\)</span> 的方阵。如果方程个数和未知量个数不相等，不能用行列式判断，需要第三章的秩。</p>\n<h3 class=\"md-h3\">2. 例题：判断齐次方程组是否有非零解</h3>\n<p>方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\n2x_1-x_2=0,\\\\\nx_1+x_2=0\n\\end{cases}\n$$</div>\n<p>的系数行列式为</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}2&amp;-1\\\\1&amp;1\\end{vmatrix}=2\\cdot1-(-1)\\cdot1=2+1=3\\ne0.\n$$</div>\n<p>所以它只有零解 <span class=\"math-inline\">\\(x_1=0,x_2=0\\)</span>。</p>\n<p>再如</p>\n<div class=\"math-display\">$$\n\\begin{cases}\nx_1+2x_2=0,\\\\\n2x_1+4x_2=0\n\\end{cases}\n$$</div>\n<p>的系数行列式为</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;2\\\\2&amp;4\\end{vmatrix}=4-4=0.\n$$</div>\n<p>第二行是第一行的 <span class=\"math-inline\">\\(2\\)</span> 倍，方程组实际上只有第一个方程有效，<span class=\"math-inline\">\\(x_1=-2x_2\\)</span>，可以取 <span class=\"math-inline\">\\(x_2=1,x_1=-2\\)</span> 作为非零解。因此它有非零解。</p>\n<h3 class=\"md-h3\">3. 克拉默法则的局限</h3>\n<p>克拉默法则在理论上很漂亮，但实际使用时要注意局限：</p>\n<ol><li><strong>只适用于“方程个数 = 未知量个数”的方程组。</strong> 如果 <span class=\"math-inline\">\\(m\\ne n\\)</span>，系数矩阵不是方阵，没有 <span class=\"math-inline\">\\(|A|\\)</span> 可以用。</li><li><strong>只在 <span class=\"math-inline\">\\(|A|\\ne0\\)</span> 时给出唯一解。</strong> 如果 <span class=\"math-inline\">\\(|A|=0\\)</span>，非齐次方程组可能无解，也可能有无穷多解，克拉默法则不能直接判断，更不能套用除法。</li><li><strong>计算量很大。</strong> 对 <span class=\"math-inline\">\\(n\\)</span> 元方程组，要计算 <span class=\"math-inline\">\\(n+1\\)</span> 个 <span class=\"math-inline\">\\(n\\)</span> 阶行列式；按定义展开的复杂度随 <span class=\"math-inline\">\\(n\\)</span> 增长非常快。实际解方程组通常用第三章的高斯消元法（初等行变换），计算量小得多。</li><li><strong>它不能直接给出通解。</strong> 即使方程组有无穷多解，克拉默法则也只处理有唯一解的情形；通解需要用后面第三章的初等行变换和第四章的基础解系来求。</li></ol>\n<p>因此，克拉默法则更适合：</p>\n<ul><li>理论证明；</li><li>低阶（尤其是 <span class=\"math-inline\">\\(2\\)</span>、<span class=\"math-inline\">\\(3\\)</span> 阶）方程组的快速求解；</li><li>判断齐次方程组是否有非零解；</li><li>含参数的方程组中分析唯一解的条件。</li></ul>\n<p>真正的通用解法是第三章要学的<strong>高斯消元法</strong>。</p>\n<h3 class=\"md-h3\">4. 例题：含参数的齐次方程组</h3>\n<p>问 <span class=\"math-inline\">\\(k\\)</span> 取何值时，方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\nx_1+x_2=0,\\\\\nkx_1+x_2=0\n\\end{cases}\n$$</div>\n<p>有非零解？</p>\n<p>齐次方程组有非零解的条件是系数行列式等于 <span class=\"math-inline\">\\(0\\)</span>：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;1\\\\k&amp;1\\end{vmatrix}=1\\cdot1-1\\cdot k=1-k.\n$$</div>\n<p>令 <span class=\"math-inline\">\\(1-k=0\\)</span>，得 <span class=\"math-inline\">\\(k=1\\)</span>。当 <span class=\"math-inline\">\\(k=1\\)</span> 时，两个方程都是 <span class=\"math-inline\">\\(x_1+x_2=0\\)</span>，有非零解（例如 <span class=\"math-inline\">\\(x_1=1,x_2=-1\\)</span>）；当 <span class=\"math-inline\">\\(k\\ne1\\)</span> 时只有零解。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>克拉默法则的前提是方程组为 <span class=\"math-inline\">\\(n\\)</span> 个方程、<span class=\"math-inline\">\\(n\\)</span> 个未知量，且 <span class=\"math-inline\">\\(D\\ne0\\)</span>；条件不满足不能硬套。</li><li><span class=\"math-inline\">\\(D_j\\)</span> 是替换第 <span class=\"math-inline\">\\(j\\)</span> 列，不是第 <span class=\"math-inline\">\\(j\\)</span> 行；常数项列只替换一列，其他列不动。</li><li>齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span>：有非零解 <span class=\"math-inline\">\\(\\iff |A|=0\\)</span>，不要记反。</li><li>非齐次方程组 <span class=\"math-inline\">\\(D=0\\)</span> 时不能写成 <span class=\"math-inline\">\\(x_i=D_i/D\\)</span>；要另外判断是无解还是无穷多解。</li><li>用克拉默法则解出解后，建议代回原方程组检查，尤其是含分数时。</li><li>克拉默法则不是解方程组的唯一方法，也不是最实用的方法；不要把所有方程组都拿去算 <span class=\"math-inline\">\\(n+1\\)</span> 个行列式。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>克拉默法则：当 <span class=\"math-inline\">\\(n\\)</span> 个方程 <span class=\"math-inline\">\\(n\\)</span> 个未知量的方程组系数行列式 <span class=\"math-inline\">\\(D\\ne0\\)</span> 时，有唯一解</li></ul>\n<div class=\"math-display\">$$\n  x_j=\\frac{D_j}{D}\\quad(j=1,\\dots,n),\n  $$</div>\n<p>  其中 <span class=\"math-inline\">\\(D_j\\)</span> 是把第 <span class=\"math-inline\">\\(j\\)</span> 列换成常数项列后的行列式。</p>\n<ul><li>齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span>（<span class=\"math-inline\">\\(n\\)</span> 元）只有零解 <span class=\"math-inline\">\\(\\iff |A|\\ne0\\)</span>；有非零解 <span class=\"math-inline\">\\(\\iff |A|=0\\)</span>。</li><li>局限：要求方阵且 <span class=\"math-inline\">\\(D\\ne0\\)</span>；<span class=\"math-inline\">\\(D=0\\)</span> 的情况需第三章用秩讨论；计算量大，实际常用高斯消元法。</li></ul>",
          "questions": [
            {
              "id": "ch02-s4-kp1-01",
              "chapter": 2,
              "section": 4,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "$n$ 元线性方程组 $Ax=b$（$n$ 个方程、$n$ 个未知量）能用克拉默法则求解的条件是（ ）。",
              "options": [
                "$|A|=0$",
                "$|A|\\ne0$",
                "$b\\ne0$",
                "$A$ 为对称矩阵"
              ],
              "answer": [
                1
              ],
              "explanation": "克拉默法则要求方程个数等于未知量个数，且系数行列式 $D=|A|\\ne0$。"
            },
            {
              "id": "ch02-s4-kp1-02",
              "chapter": 2,
              "section": 4,
              "kp": 1,
              "type": "fill",
              "difficulty": 1,
              "stem": "设某三阶线性方程组系数行列式 $D=3$，替换第一列后 $D_1=-6$，则 $x_1=$ ____。",
              "answer": [
                "-2"
              ],
              "explanation": "由克拉默法则 $x_1=D_1/D=-6/3=-2$。"
            },
            {
              "id": "ch02-s4-kp2-01",
              "chapter": 2,
              "section": 4,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A$ 为 $n$ 阶矩阵，$n$ 元齐次线性方程组 $Ax=0$ 有非零解的充分必要条件是（ ）。",
              "options": [
                "$|A|=0$",
                "$|A|\\ne0$",
                "$|A|=1$",
                "$A=O$"
              ],
              "answer": [
                0
              ],
              "explanation": "齐次方程组 $Ax=0$ 有非零解的充分必要条件是 $|A|=0$：若 $|A|\\ne0$，由克拉默法则只有零解；若 $|A|=0$，除零解外还有非零解。"
            },
            {
              "id": "ch02-s4-kp2-02",
              "chapter": 2,
              "section": 4,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "关于克拉默法则，下列说法正确的是（ ）。",
              "options": [
                "系数行列式为零时，非齐次方程组一定无解",
                "系数行列式为零时，非齐次方程组可能无解也可能有无穷多解",
                "克拉默法则适用于任意 $m\\times n$ 线性方程组",
                "系数行列式为零时，仍可用 $x_j=D_j/D$ 得到唯一解"
              ],
              "answer": [
                1
              ],
              "explanation": "当系数行列式 $D=0$ 时，不能使用 $x_j=D_j/D$，方程组的解可能不存在，也可能不唯一；克拉默法则只适用于方程个数等于未知量个数的方阵情形，而且计算量大。"
            }
          ],
          "source": "content/ch02/s04.md"
        },
        {
          "id": "ch02-s5",
          "num": 5,
          "title": "矩阵分块法",
          "pages": "p.46–52",
          "hours": 2.5,
          "kps": [
            {
              "idx": 1,
              "title": "分块矩阵及其运算",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "分块对角矩阵与分块求逆",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">2.5 矩阵分块法</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解矩阵分块的思想：把大矩阵拆成几个小矩阵来处理</li><li>掌握分块矩阵的加法、数乘、乘法和转置规则，知道分块“相容”的条件</li><li>掌握分块对角矩阵的行列式和逆矩阵</li><li>了解分块上三角矩阵的行列式和求逆公式，会用分块简化计算</li></ul>\n<h2 class=\"md-h2\">为什么要把矩阵分块</h2>\n<p>当一个矩阵很大，但其中有一些部分是 <span class=\"math-inline\">\\(0\\)</span>、或者几个小块结构相似时，逐个数计算既麻烦又容易出错。</p>\n<p>例如</p>\n<div class=\"math-display\">$$\nB=\\begin{pmatrix}\n1&amp;2&amp;0&amp;0\\\\\n0&amp;1&amp;0&amp;0\\\\\n0&amp;0&amp;2&amp;0\\\\\n0&amp;0&amp;0&amp;3\n\\end{pmatrix}\n$$</div>\n<p>看起来是四阶矩阵，但左下和右上都是 <span class=\"math-inline\">\\(0\\)</span>，真正有内容的只是左上角的 <span class=\"math-inline\">\\(2\\times2\\)</span> 块和右下角的 <span class=\"math-inline\">\\(2\\times2\\)</span> 块。如果把它看成</p>\n<div class=\"math-display\">$$\nB=\\begin{pmatrix}\nB_1&amp;O\\\\\nO&amp;B_2\n\\end{pmatrix},\n\\qquad\nB_1=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix},\\quad\nB_2=\\begin{pmatrix}2&amp;0\\\\0&amp;3\\end{pmatrix},\n$$</div>\n<p>那么求逆、算行列式都可以在 <span class=\"math-inline\">\\(2\\times2\\)</span> 的小块上完成，不用去碰四阶行列式。</p>\n<p>这就是<strong>分块法</strong>：把矩阵按行、列切成若干块，把每个小块当作一个“元素”来运算。</p>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>分块矩阵及其运算</h2>\n<h3 class=\"md-h3\">1. 什么是分块矩阵</h3>\n<p>用若干条横线和竖线把矩阵分割成若干个小矩阵，每个小矩阵称为<strong>子块</strong>，以子块为元素的矩阵称为<strong>分块矩阵</strong>。</p>\n<p>例如把</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}\n1&amp;2&amp;3&amp;4\\\\\n5&amp;6&amp;7&amp;8\\\\\n9&amp;10&amp;11&amp;12\n\\end{pmatrix}\n$$</div>\n<p>按“前两列、后两列”竖着切开，得到</p>\n<div class=\"math-display\">$$\nA=\\left(\\begin{array}{cc|cc}\n1&amp;2&amp;3&amp;4\\\\\n5&amp;6&amp;7&amp;8\\\\\n9&amp;10&amp;11&amp;12\n\\end{array}\\right)\n=\n\\begin{pmatrix}\nA_1&amp;A_2\n\\end{pmatrix},\n$$</div>\n<p>其中</p>\n<div class=\"math-display\">$$\nA_1=\\begin{pmatrix}1&amp;2\\\\5&amp;6\\\\9&amp;10\\end{pmatrix},\\qquad\nA_2=\\begin{pmatrix}3&amp;4\\\\7&amp;8\\\\11&amp;12\\end{pmatrix}.\n$$</div>\n<p>分块的方式不是唯一的：可以横着切、竖着切，也可以同时横竖都切。选择哪种分块，取决于怎样计算最方便。</p>\n<h3 class=\"md-h3\">2. 分块矩阵的加法与数乘</h3>\n<p><strong>加法</strong>：两个矩阵只有在<strong>分块方式完全相同</strong>（行和列的切法一致）且对应子块同型时，才能按块相加：</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}A_1&amp;A_2\\\\A_3&amp;A_4\\end{pmatrix}\n+\n\\begin{pmatrix}B_1&amp;B_2\\\\B_3&amp;B_4\\end{pmatrix}\n=\n\\begin{pmatrix}A_1+B_1&amp;A_2+B_2\\\\A_3+B_3&amp;A_4+B_4\\end{pmatrix}.\n$$</div>\n<p><strong>数乘</strong>：一个数乘分块矩阵，就是每个子块都乘这个数：</p>\n<div class=\"math-display\">$$\nk\\begin{pmatrix}A_1&amp;A_2\\\\A_3&amp;A_4\\end{pmatrix}\n=\n\\begin{pmatrix}kA_1&amp;kA_2\\\\kA_3&amp;kA_4\\end{pmatrix}.\n$$</div>\n<p>数乘没有额外条件，因为每个元素都乘 <span class=\"math-inline\">\\(k\\)</span>。</p>\n<h3 class=\"md-h3\">3. 分块矩阵的乘法</h3>\n<p>分块矩阵的乘法形式上像普通矩阵乘法，但有一个关键条件：<strong>左矩阵的列分块方式必须和右矩阵的行分块方式相容</strong>。</p>\n<p>设</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}\nA_{11}&amp;A_{12}&amp;\\cdots&amp;A_{1s}\\\\\nA_{21}&amp;A_{22}&amp;\\cdots&amp;A_{2s}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\nA_{r1}&amp;A_{r2}&amp;\\cdots&amp;A_{rs}\n\\end{pmatrix},\\qquad\nB=\\begin{pmatrix}\nB_{11}&amp;B_{12}&amp;\\cdots&amp;B_{1t}\\\\\nB_{21}&amp;B_{22}&amp;\\cdots&amp;B_{2t}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\nB_{s1}&amp;B_{s2}&amp;\\cdots&amp;B_{st}\n\\end{pmatrix}.\n$$</div>\n<p>这里 <span class=\"math-inline\">\\(A\\)</span> 的列分块有 <span class=\"math-inline\">\\(s\\)</span> 块，<span class=\"math-inline\">\\(B\\)</span> 的行分块也有 <span class=\"math-inline\">\\(s\\)</span> 块，并且 <span class=\"math-inline\">\\(A\\)</span> 的第 <span class=\"math-inline\">\\(k\\)</span> 列块的列数等于 <span class=\"math-inline\">\\(B\\)</span> 的第 <span class=\"math-inline\">\\(k\\)</span> 行块的行数。这时</p>\n<div class=\"math-display\">$$\nAB=\n\\begin{pmatrix}\nC_{11}&amp;\\cdots&amp;C_{1t}\\\\\n\\vdots&amp;&amp;\\vdots\\\\\nC_{r1}&amp;\\cdots&amp;C_{rt}\n\\end{pmatrix},\n\\qquad\nC_{ij}=\\sum_{k=1}^{s}A_{ik}B_{kj}.\n$$</div>\n<p>也就是说，仍按“左行块 × 右列块”的规则相乘，再相加。</p>\n<p><strong>不相容的情况</strong>：如果 <span class=\"math-inline\">\\(A\\)</span> 按列分成 <span class=\"math-inline\">\\(2\\)</span> 块，而 <span class=\"math-inline\">\\(B\\)</span> 按行分成 <span class=\"math-inline\">\\(3\\)</span> 块，或者对应块的内部维度对不上，就不能直接按块相乘。需要重新分块，或者放弃分块直接按元素算。</p>\n<h3 class=\"md-h3\">4. 例题：用分块做乘法</h3>\n<p>设</p>\n<div class=\"math-display\">$$\nA=\\left(\\begin{array}{cc|cc}\n1&amp;0&amp;2&amp;0\\\\\n0&amp;1&amp;0&amp;2\\\\ \\hline\n0&amp;0&amp;1&amp;0\\\\\n0&amp;0&amp;0&amp;1\n\\end{array}\\right),\\qquad\nB=\\left(\\begin{array}{cc|cc}\n1&amp;2&amp;0&amp;0\\\\\n3&amp;4&amp;0&amp;0\\\\ \\hline\n0&amp;0&amp;5&amp;6\\\\\n0&amp;0&amp;7&amp;8\n\\end{array}\\right).\n$$</div>\n<p>把 <span class=\"math-inline\">\\(A\\)</span> 分为 <span class=\"math-inline\">\\(2\\times2\\)</span> 块（每块 <span class=\"math-inline\">\\(2\\times2\\)</span>）：</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}A_1&amp;A_2\\\\O&amp;E_2\\end{pmatrix},\n\\quad\nA_1=E_2=\\begin{pmatrix}1&amp;0\\\\0&amp;1\\end{pmatrix},\n\\quad\nA_2=\\begin{pmatrix}2&amp;0\\\\0&amp;2\\end{pmatrix}=2E_2.\n$$</div>\n<p>把 <span class=\"math-inline\">\\(B\\)</span> 也分为 <span class=\"math-inline\">\\(2\\times2\\)</span> 块：</p>\n<div class=\"math-display\">$$\nB=\\begin{pmatrix}B_1&amp;O\\\\O&amp;B_2\\end{pmatrix},\n\\quad\nB_1=\\begin{pmatrix}1&amp;2\\\\3&amp;4\\end{pmatrix},\n\\quad\nB_2=\\begin{pmatrix}5&amp;6\\\\7&amp;8\\end{pmatrix}.\n$$</div>\n<p>按块相乘：</p>\n<div class=\"math-display\">$$\nAB=\n\\begin{pmatrix}\nA_1B_1+A_2O&amp;A_1O+A_2B_2\\\\\nOB_1+E_2O&amp;OO+E_2B_2\n\\end{pmatrix}\n=\n\\begin{pmatrix}\nB_1&amp;2B_2\\\\\nO&amp;B_2\n\\end{pmatrix}.\n$$</div>\n<p>即</p>\n<div class=\"math-display\">$$\nAB=\n\\left(\\begin{array}{cc|cc}\n1&amp;2&amp;10&amp;12\\\\\n3&amp;4&amp;14&amp;16\\\\ \\hline\n0&amp;0&amp;5&amp;6\\\\\n0&amp;0&amp;7&amp;8\n\\end{array}\\right).\n$$</div>\n<p>如果不分块，就要做 <span class=\"math-inline\">\\(2\\times2=16\\)</span> 个“行乘列”的小计算；分块以后只需要算 <span class=\"math-inline\">\\(B_1\\)</span> 和 <span class=\"math-inline\">\\(2B_2\\)</span>，简单很多。</p>\n<h3 class=\"md-h3\">5. 分块矩阵的转置</h3>\n<p>分块矩阵转置时，要遵守两条：</p>\n<ol><li>每个子块自身要转置；</li><li>子块的位置要按“行列互换”整体转置，顺序也会反过来。</li></ol>\n<p>对于 <span class=\"math-inline\">\\(2\\times2\\)</span> 分块：</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}A&amp;B\\\\C&amp;D\\end{pmatrix}^T\n=\n\\begin{pmatrix}A^T&amp;C^T\\\\B^T&amp;D^T\\end{pmatrix}.\n$$</div>\n<p>注意不是</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}A^T&amp;B^T\\\\C^T&amp;D^T\\end{pmatrix}.\n$$</div>\n<p>原来的右上块 <span class=\"math-inline\">\\(B\\)</span> 转置后跑到左下角，原来的左下块 <span class=\"math-inline\">\\(C\\)</span> 转置后跑到右上角。</p>\n<p>例如</p>\n<div class=\"math-display\">$$\nM=\\begin{pmatrix}\n1&amp;2&amp;3\\\\\n4&amp;5&amp;6\\\\\n7&amp;8&amp;9\n\\end{pmatrix}\n=\n\\begin{pmatrix}\nA&amp;B\\\\\nC&amp;D\n\\end{pmatrix},\n$$</div>\n<p>按 <span class=\"math-inline\">\\(1+2\\)</span> 行、<span class=\"math-inline\">\\(1+2\\)</span> 列分块，其中 <span class=\"math-inline\">\\(A=(1)\\)</span>，<span class=\"math-inline\">\\(B=(2\\ 3)\\)</span>，<span class=\"math-inline\">\\(C=\\begin{pmatrix}4\\\\7\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(D=\\begin{pmatrix}5&amp;6\\\\8&amp;9\\end{pmatrix}\\)</span>。转置后</p>\n<div class=\"math-display\">$$\nM^T=\n\\begin{pmatrix}\n1&amp;4&amp;7\\\\\n2&amp;5&amp;8\\\\\n3&amp;6&amp;9\n\\end{pmatrix}.\n$$</div>\n<p>按同样方式分块，就是</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}\nA^T&amp;C^T\\\\\nB^T&amp;D^T\n\\end{pmatrix},\n$$</div>\n<p>正好验证了上面的规则。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>分块对角矩阵与分块求逆</h2>\n<h3 class=\"md-h3\">1. 分块对角矩阵</h3>\n<p>形如</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}\nA_1&amp;O&amp;\\cdots&amp;O\\\\\nO&amp;A_2&amp;\\cdots&amp;O\\\\\n\\vdots&amp;\\vdots&amp;\\ddots&amp;\\vdots\\\\\nO&amp;O&amp;\\cdots&amp;A_s\n\\end{pmatrix}\n=\\operatorname{diag}(A_1,A_2,\\dots,A_s)\n$$</div>\n<p>的矩阵称为<strong>分块对角矩阵</strong>，其中每个 <span class=\"math-inline\">\\(A_i\\)</span> 是方阵，非对角块都是零矩阵。</p>\n<p>注意：这些 <span class=\"math-inline\">\\(A_i\\)</span> 的阶数可以不同。例如 <span class=\"math-inline\">\\(A_1\\)</span> 是 <span class=\"math-inline\">\\(2\\times2\\)</span>，<span class=\"math-inline\">\\(A_2\\)</span> 是 <span class=\"math-inline\">\\(3\\times3\\)</span>，合起来是 <span class=\"math-inline\">\\(5\\times5\\)</span> 的分块对角矩阵。</p>\n<h3 class=\"md-h3\">2. 分块对角矩阵的行列式</h3>\n<p>若 <span class=\"math-inline\">\\(A=\\operatorname{diag}(A_1,\\dots,A_s)\\)</span>，则</p>\n<div class=\"math-display\">$$\n|A|=|A_1||A_2|\\cdots|A_s|.\n$$</div>\n<p>直观理解：把每一块都化成上三角，整个大矩阵也变成上三角；它的主对角线元素的乘积是各块主对角线乘积的乘积，正好就是各块行列式的乘积。</p>\n<p>例如</p>\n<div class=\"math-display\">$$\nB=\\begin{pmatrix}\n1&amp;2&amp;0&amp;0\\\\\n0&amp;1&amp;0&amp;0\\\\\n0&amp;0&amp;2&amp;0\\\\\n0&amp;0&amp;0&amp;3\n\\end{pmatrix}\n=\n\\begin{pmatrix}\nB_1&amp;O\\\\\nO&amp;B_2\n\\end{pmatrix},\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(B_1=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(B_2=\\begin{pmatrix}2&amp;0\\\\0&amp;3\\end{pmatrix}\\)</span>。则</p>\n<div class=\"math-display\">$$\n|B_1|=1\\times1-2\\times0=1,\n$$</div>\n<div class=\"math-display\">$$\n|B_2|=2\\times3-0\\times0=6,\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\n|B|=|B_1||B_2|=1\\times6=6.\n$$</div>\n<h3 class=\"md-h3\">3. 分块对角矩阵的逆</h3>\n<p>如果每个对角块 <span class=\"math-inline\">\\(A_i\\)</span> 都可逆，那么 <span class=\"math-inline\">\\(A\\)</span> 也可逆，并且</p>\n<div class=\"math-display\">$$\nA^{-1}=\n\\begin{pmatrix}\nA_1^{-1}&amp;O&amp;\\cdots&amp;O\\\\\nO&amp;A_2^{-1}&amp;\\cdots&amp;O\\\\\n\\vdots&amp;\\vdots&amp;\\ddots&amp;\\vdots\\\\\nO&amp;O&amp;\\cdots&amp;A_s^{-1}\n\\end{pmatrix}\n=\n\\operatorname{diag}(A_1^{-1},A_2^{-1},\\dots,A_s^{-1}).\n$$</div>\n<p>验证：把 <span class=\"math-inline\">\\(A\\)</span> 与右边相乘，对角块分别得到 <span class=\"math-inline\">\\(A_iA_i^{-1}=E\\)</span>，非对角块都是 <span class=\"math-inline\">\\(O\\)</span>，结果就是单位矩阵。</p>\n<p>继续上面的 <span class=\"math-inline\">\\(B\\)</span>：</p>\n<ul><li><span class=\"math-inline\">\\(B_1=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(|B_1|=1\\)</span>，</li></ul>\n<div class=\"math-display\">$$\n  B_1^{-1}=\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix}.\n  $$</div>\n<ul><li><span class=\"math-inline\">\\(B_2=\\begin{pmatrix}2&amp;0\\\\0&amp;3\\end{pmatrix}\\)</span> 是对角矩阵，</li></ul>\n<div class=\"math-display\">$$\n  B_2^{-1}=\\begin{pmatrix}\\frac12&amp;0\\\\0&amp;\\frac13\\end{pmatrix}.\n  $$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nB^{-1}=\n\\left(\\begin{array}{cc|cc}\n1&amp;-2&amp;0&amp;0\\\\\n0&amp;1&amp;0&amp;0\\\\ \\hline\n0&amp;0&amp;\\frac12&amp;0\\\\\n0&amp;0&amp;0&amp;\\frac13\n\\end{array}\\right).\n$$</div>\n<p>注意：<strong>分块对角矩阵的逆是各块分别求逆，保持位置不变</strong>，不需要交换块，也不要把奇数阶块变成它的负矩阵——那是二阶求逆公式里的副对角线变号，不要混淆。</p>\n<h3 class=\"md-h3\">4. 分块对角矩阵的幂</h3>\n<p>若 <span class=\"math-inline\">\\(A=\\operatorname{diag}(A_1,\\dots,A_s)\\)</span>，则</p>\n<div class=\"math-display\">$$\nA^k=\\operatorname{diag}(A_1^k,A_2^k,\\dots,A_s^k).\n$$</div>\n<p>因为每次相乘，只有同一位置的对角块能乘在一起，杂在非对角位置的块全互相乘成零。</p>\n<h3 class=\"md-h3\">5. 分块三角矩阵（了解）</h3>\n<p>若</p>\n<div class=\"math-display\">$$\nM=\\begin{pmatrix}A&amp;B\\\\O&amp;C\\end{pmatrix},\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(A,C\\)</span> 都是方阵，<span class=\"math-inline\">\\(O\\)</span> 是与 <span class=\"math-inline\">\\(B\\)</span> 行数、<span class=\"math-inline\">\\(A\\)</span> 列数匹配的零矩阵，则 <span class=\"math-inline\">\\(M\\)</span> 称为<strong>分块上三角矩阵</strong>。</p>\n<p>它的行列式为</p>\n<div class=\"math-display\">$$\n|M|=\\begin{vmatrix}A&amp;B\\\\O&amp;C\\end{vmatrix}=|A||C|.\n$$</div>\n<p>直观上，可以把 <span class=\"math-inline\">\\(A,C\\)</span> 分别化上三角，整个 <span class=\"math-inline\">\\(M\\)</span> 也变成上三角，主对角线乘积分成 <span class=\"math-inline\">\\(A\\)</span> 和 <span class=\"math-inline\">\\(C\\)</span> 两部分，所以是 <span class=\"math-inline\">\\(|A||C|\\)</span>。类似地，分块下三角矩阵 <span class=\"math-inline\">\\(\\begin{pmatrix}A&amp;O\\\\B&amp;C\\end{pmatrix}\\)</span> 的行列式也是 <span class=\"math-inline\">\\(|A||C|\\)</span>。</p>\n<p>如果 <span class=\"math-inline\">\\(A,C\\)</span> 都可逆，则</p>\n<div class=\"math-display\">$$\nM^{-1}=\n\\begin{pmatrix}\nA^{-1}&amp;-A^{-1}BC^{-1}\\\\\nO&amp;C^{-1}\n\\end{pmatrix}.\n$$</div>\n<p><strong>验证这个公式：</strong></p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}A&amp;B\\\\O&amp;C\\end{pmatrix}\n\\begin{pmatrix}A^{-1}&amp;-A^{-1}BC^{-1}\\\\O&amp;C^{-1}\\end{pmatrix}\n=\n\\begin{pmatrix}\nAA^{-1}&amp;-AA^{-1}BC^{-1}+BC^{-1}\\\\\nOA^{-1}+CO&amp;OC^{-1}\n\\end{pmatrix}\n=\n\\begin{pmatrix}\nE&amp;-BC^{-1}+BC^{-1}\\\\\nO&amp;E\n\\end{pmatrix}\n=\n\\begin{pmatrix}E&amp;O\\\\O&amp;E\\end{pmatrix}.\n$$</div>\n<p>关键是要注意乘法顺序：<span class=\"math-inline\">\\(A^{-1}B C^{-1}\\)</span> 不能随便换序。这也说明为什么求逆时要考虑 <span class=\"math-inline\">\\(X\\)</span> 在左边还是右边。</p>\n<h3 class=\"md-h3\">6. 例题：用分块三角公式求逆</h3>\n<p>设</p>\n<div class=\"math-display\">$$\nM=\\begin{pmatrix}\n1&amp;2&amp;3\\\\\n0&amp;1&amp;4\\\\\n0&amp;0&amp;2\n\\end{pmatrix}.\n$$</div>\n<p>把 <span class=\"math-inline\">\\(M\\)</span> 按 <span class=\"math-inline\">\\(2+1\\)</span> 分块：</p>\n<div class=\"math-display\">$$\nM=\\begin{pmatrix}\nA&amp;B\\\\\nO&amp;C\n\\end{pmatrix},\n\\quad\nA=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix},\\quad\nB=\\begin{pmatrix}3\\\\4\\end{pmatrix},\\quad\nC=(2).\n$$</div>\n<p><span class=\"math-inline\">\\(A\\)</span> 的行列式为 <span class=\"math-inline\">\\(1\\)</span>，可逆：</p>\n<div class=\"math-display\">$$\nA^{-1}=\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix},\n$$</div>\n<p><span class=\"math-inline\">\\(C^{-1}=\\left(\\frac12\\right)\\)</span>。</p>\n<p>代入公式：</p>\n<div class=\"math-display\">$$\nM^{-1}=\n\\begin{pmatrix}\nA^{-1}&amp;-A^{-1}BC^{-1}\\\\\nO&amp;C^{-1}\n\\end{pmatrix}.\n$$</div>\n<p>先算</p>\n<div class=\"math-display\">$$\nA^{-1}B=\n\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix}\n\\begin{pmatrix}3\\\\4\\end{pmatrix}\n=\n\\begin{pmatrix}3-8\\\\4\\end{pmatrix}\n=\n\\begin{pmatrix}-5\\\\4\\end{pmatrix}.\n$$</div>\n<p>再乘 <span class=\"math-inline\">\\(C^{-1}=\\frac12\\)</span>：</p>\n<div class=\"math-display\">$$\n-A^{-1}BC^{-1}\n=\n-\\frac12\\begin{pmatrix}-5\\\\4\\end{pmatrix}\n=\n\\begin{pmatrix}\\frac52\\\\-2\\end{pmatrix}.\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\nM^{-1}=\n\\begin{pmatrix}\n1&amp;-2&amp;\\frac52\\\\\n0&amp;1&amp;-2\\\\\n0&amp;0&amp;\\frac12\n\\end{pmatrix}.\n$$</div>\n<p>可以直接验算 <span class=\"math-inline\">\\(MM^{-1}=E\\)</span>。 答案与逐行消元求逆一致。</p>\n<h3 class=\"md-h3\">7. 什么时候用分块法</h3>\n<ul><li>矩阵有大量 <span class=\"math-inline\">\\(0\\)</span>，特别是分块对角、分块三角结构；</li><li>矩阵可以按列或按行分成几个结构相似的小矩阵（例如数据处理中的特征分组）；</li><li>求逆、求幂、求行列式时，把高阶问题降为低阶问题；</li><li>证明某些公式时，用分块记号把复杂公式写短。</li></ul>\n<p>分块法不是新运算，它只是矩阵运算的一种“整理术”。只要分块相容，规则和普通矩阵运算完全一样。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>分块相加要求两个矩阵的分块方式完全相同；分块相乘要求左矩阵的列分块与右矩阵的行分块相容。</li><li>分块矩阵转置时，子块自身要转置，同时子块的位置也要整体转置，不能只把每个子块转置后原地放回。</li><li>分块对角矩阵的行列式是各块行列式相乘，不是相加；逆矩阵是各块逆矩阵放在原位置，不是把块交换。</li><li>分块对角矩阵求逆要求每个对角块都可逆；只要有一个块不可逆，整个分块对角矩阵就不可逆。</li><li>分块三角矩阵的行列式 <span class=\"math-inline\">\\(|M|=|A||C|\\)</span> 要求 <span class=\"math-inline\">\\(A,C\\)</span> 是方阵；求逆公式中的 <span class=\"math-inline\">\\(B\\)</span>、<span class=\"math-inline\">\\(A^{-1}BC^{-1}\\)</span> 位置和顺序不能写乱。</li><li>不要把分块矩阵和分块行列式混淆：分块矩阵是一个以子块为元素的矩阵，只有在分块相容时才能按普通矩阵规则运算。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>分块矩阵：把矩阵按行、列切成子块，在相容的前提下可以按普通矩阵规则运算。</li><li>分块乘法：左行块 × 右列块；分块转置：子块转置并交换位置。</li><li>分块对角矩阵：</li></ul>\n<div class=\"math-display\">$$\n  |A|=|A_1|\\cdots|A_s|,\\qquad\n  A^{-1}=\\operatorname{diag}(A_1^{-1},\\dots,A_s^{-1})\n  $$</div>\n<p>  （当每个 <span class=\"math-inline\">\\(A_i\\)</span> 可逆时）。</p>\n<ul><li>分块三角矩阵：</li></ul>\n<div class=\"math-display\">$$\n  \\begin{vmatrix}A&amp;B\\\\O&amp;C\\end{vmatrix}=|A||C|,\n  \\qquad\n  \\begin{pmatrix}A&amp;B\\\\O&amp;C\\end{pmatrix}^{-1}\n  =\n  \\begin{pmatrix}\n  A^{-1}&amp;-A^{-1}BC^{-1}\\\\\n  O&amp;C^{-1}\n  \\end{pmatrix}.\n  $$</div>",
          "questions": [
            {
              "id": "ch02-s5-kp1-01",
              "chapter": 2,
              "section": 5,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "分块矩阵 $\\begin{pmatrix}A&B\\\\C&D\\end{pmatrix}$ 的转置为（ ）。",
              "options": [
                "$\\begin{pmatrix}A^T&B^T\\\\C^T&D^T\\end{pmatrix}$",
                "$\\begin{pmatrix}A^T&C^T\\\\B^T&D^T\\end{pmatrix}$",
                "$\\begin{pmatrix}A&C\\\\B&D\\end{pmatrix}$",
                "$\\begin{pmatrix}D^T&B^T\\\\C^T&A^T\\end{pmatrix}$"
              ],
              "answer": [
                1
              ],
              "explanation": "转置时子块转置并交换块的位置：第一行变为第一列，故为 $\\begin{pmatrix}A^T&C^T\\\\B^T&D^T\\end{pmatrix}$。"
            },
            {
              "id": "ch02-s5-kp2-01",
              "chapter": 2,
              "section": 5,
              "kp": 2,
              "type": "fill",
              "difficulty": 1,
              "stem": "设分块对角矩阵 $A=\\operatorname{diag}(A_1,A_2)$，$|A_1|=2$，$|A_2|=-3$，则 $|A|=$ ____。",
              "answer": [
                "-6"
              ],
              "explanation": "分块对角矩阵的行列式等于各对角块行列式之积：$2\\times(-3)=-6$。"
            },
            {
              "id": "ch02-s5-kp2-02",
              "chapter": 2,
              "section": 5,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A=\\operatorname{diag}(A_1,A_2)$，且 $A_1,A_2$ 均可逆，则 $A^{-1}=$（ ）。",
              "options": [
                "$\\operatorname{diag}(A_1^{-1},A_2^{-1})$",
                "$\\operatorname{diag}(A_2^{-1},A_1^{-1})$",
                "$\\operatorname{diag}(A_1^{-1},A_2)$",
                "$\\operatorname{diag}(A_1,A_2^{-1})$"
              ],
              "answer": [
                0
              ],
              "explanation": "分块对角矩阵求逆：对角块分别求逆，顺序不变。"
            },
            {
              "id": "ch02-s5-kp2-03",
              "chapter": 2,
              "section": 5,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $A=\\operatorname{diag}\\left(\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix},(3)\\right)$，则 $A^{-1}$ 的左上角 $2\\times2$ 分块为 $\\begin{pmatrix}1&a\\\\0&1\\end{pmatrix}$，其中 $a=$ ____。",
              "answer": [
                "-2"
              ],
              "explanation": "$\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}^{-1}=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}$，故 $a=-2$。"
            },
            {
              "id": "ch02-s5-kp2-04",
              "chapter": 2,
              "section": 5,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "分块三角矩阵 $M=\\begin{pmatrix}A&B\\\\O&C\\end{pmatrix}$（其中 $A,C$ 为方阵）的行列式为（ ）。",
              "options": [
                "$|A||C|$",
                "$|A|+|C|$",
                "$|A||C|-|B|$",
                "$|A-B||C|$"
              ],
              "answer": [
                0
              ],
              "explanation": "分块上三角矩阵 $M=\\begin{pmatrix}A&B\\\\O&C\\end{pmatrix}$ 可把 $A,C$ 分别化为上三角，整体也化为上三角，故 $|M|=|A||C|$。"
            }
          ],
          "source": "content/ch02/s05.md"
        }
      ]
    },
    {
      "id": "ch03",
      "num": 3,
      "title": "矩阵的初等变换与线性方程组",
      "pages": "p.56–80",
      "hours": 11,
      "sections": [
        {
          "id": "ch03-s1",
          "num": 1,
          "title": "矩阵的初等变换",
          "pages": "p.56–66",
          "hours": 3,
          "kps": [
            {
              "idx": 1,
              "title": "初等变换与矩阵等价",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "行阶梯形、行最简形与标准形",
              "anchor": "kp-2"
            },
            {
              "idx": 3,
              "title": "初等矩阵与求逆（选学）",
              "anchor": "kp-3"
            }
          ],
          "html": "<h1 class=\"md-h1\">3.1 矩阵的初等变换</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>掌握三种初等行（列）变换以及矩阵等价</li><li>会把矩阵化为行阶梯形、行最简形和标准形</li><li>理解初等矩阵与初等变换的关系，会用初等行变换求逆矩阵</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>初等变换与矩阵等价</h2>\n<h3 class=\"md-h3\">三种初等变换</h3>\n<p>对矩阵的行（列）施行以下三种变换，称为<strong>初等行（列）变换</strong>：</p>\n<ol><li>对换两行（列）：<span class=\"math-inline\">\\(r_i\\leftrightarrow r_j\\)</span>；</li><li>用非零数 <span class=\"math-inline\">\\(k\\)</span> 乘某一行（列）的所有元素：<span class=\"math-inline\">\\(r_i\\times k\\)</span>（<span class=\"math-inline\">\\(k\\ne0\\)</span>）；</li><li>把某一行（列）的 <span class=\"math-inline\">\\(k\\)</span> 倍加到另一行（列）上：<span class=\"math-inline\">\\(r_i+k r_j\\)</span>。</li></ol>\n<p>注意：倍乘的数 <span class=\"math-inline\">\\(k\\)</span> 必须<strong>非零</strong>；第三种操作中某行不能加到它自己身上变成 <span class=\"math-inline\">\\(2r_i\\)</span> 这种无效形式（实际 <span class=\"math-inline\">\\(r_i+kr_i=(1+k)r_i\\)</span> 不是初等变换的标准定义）。</p>\n<h3 class=\"md-h3\">矩阵等价</h3>\n<p>如果矩阵 <span class=\"math-inline\">\\(A\\)</span> 经过有限次初等变换变成 <span class=\"math-inline\">\\(B\\)</span>，就称 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> <strong>等价</strong>，记作 <span class=\"math-inline\">\\(A\\sim B\\)</span>。等价满足：</p>\n<ul><li>反身性：<span class=\"math-inline\">\\(A\\sim A\\)</span>；</li><li>对称性：<span class=\"math-inline\">\\(A\\sim B\\Rightarrow B\\sim A\\)</span>（初等变换可逆）；</li><li>传递性：<span class=\"math-inline\">\\(A\\sim B,B\\sim C\\Rightarrow A\\sim C\\)</span>。</li></ul>\n<p><strong>定理</strong>：任意 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵 <span class=\"math-inline\">\\(A\\)</span> 都可以经过有限次初等变换化为标准形</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}E_r&amp;O\\\\O&amp;O\\end{pmatrix},\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(r\\)</span> 是标准形中左上角单位矩阵的阶数（下一节会把它叫作矩阵的秩）。两个同型矩阵等价的充要条件是它们有相同的标准形（即 <span class=\"math-inline\">\\(r\\)</span> 相同）。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>用初等行变换把 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2&amp;3\\\\2&amp;4&amp;6\\\\0&amp;1&amp;1\\end{pmatrix}\\)</span> 化为行阶梯形。</p>\n<p><span class=\"math-inline\">\\(r_2-2r_1\\)</span>：<span class=\"math-inline\">\\(\\begin{pmatrix}1&amp;2&amp;3\\\\0&amp;0&amp;0\\\\0&amp;1&amp;1\\end{pmatrix}\\)</span>；再互换 <span class=\"math-inline\">\\(r_2,r_3\\)</span>：<span class=\"math-inline\">\\(\\begin{pmatrix}1&amp;2&amp;3\\\\0&amp;1&amp;1\\\\0&amp;0&amp;0\\end{pmatrix}\\)</span>，已是行阶梯形。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>行阶梯形、行最简形与标准形</h2>\n<ul><li><strong>行阶梯形矩阵</strong>：零行在有非零元素的行下面；每一非零行的首个非零元素（主元）的列标严格大于上一行主元的列标；主元下方的元素全为零。</li><li><strong>行最简形矩阵</strong>：是行阶梯形，且每个非零行的主元都是 <span class=\"math-inline\">\\(1\\)</span>，主元所在的列其余元素全为 <span class=\"math-inline\">\\(0\\)</span>。</li><li><strong>标准形</strong>：左上角为单位矩阵 <span class=\"math-inline\">\\(E_r\\)</span>，其余元素全为 <span class=\"math-inline\">\\(0\\)</span>（需要同时用行、列变换）。</li></ul>\n<p>任意矩阵可以通过<strong>初等行变换</strong>化为行阶梯形，并进一步化为行最简形；行最简形可以唯一确定（而化简过程与顺序无关）。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>将上例矩阵继续化为行最简形：</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}1&amp;2&amp;3\\\\0&amp;1&amp;1\\\\0&amp;0&amp;0\\end{pmatrix}\n\\xrightarrow{r_1-2r_2}\n\\begin{pmatrix}1&amp;0&amp;1\\\\0&amp;1&amp;1\\\\0&amp;0&amp;0\\end{pmatrix}.\n$$</div>\n<p>这就是行最简形：主元为 <span class=\"math-inline\">\\((1,1)\\)</span> 与 <span class=\"math-inline\">\\((2,2)\\)</span> 位置的两个 <span class=\"math-inline\">\\(1\\)</span>，所在列其余元素为零。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>初等矩阵与求逆（选学）</h2>\n<p>对单位矩阵 <span class=\"math-inline\">\\(E\\)</span> 施行一次初等变换得到的矩阵称为<strong>初等矩阵</strong>。初等矩阵都可逆，且其逆仍是同类型的初等矩阵。关键结论：</p>\n<ul><li>对矩阵 <span class=\"math-inline\">\\(A\\)</span> 施行一次初等<strong>行</strong>变换，相当于在 <span class=\"math-inline\">\\(A\\)</span> 的<strong>左边</strong>乘以相应的初等矩阵；</li><li>对矩阵 <span class=\"math-inline\">\\(A\\)</span> 施行一次初等<strong>列</strong>变换，相当于在 <span class=\"math-inline\">\\(A\\)</span> 的<strong>右边</strong>乘以相应的初等矩阵。</li></ul>\n<p><strong>求逆矩阵</strong>：构造分块矩阵 <span class=\"math-inline\">\\((A\\mid E)\\)</span>，对它只用初等行变换，当左边化为 <span class=\"math-inline\">\\(E\\)</span> 时，右边就是 <span class=\"math-inline\">\\(A^{-1}\\)</span>：</p>\n<div class=\"math-display\">$$\n(A\\mid E)\\xrightarrow{\\text{初等行变换}}(E\\mid A^{-1}).\n$$</div>\n<p>同理，若 <span class=\"math-inline\">\\(A\\)</span> 可逆，解 <span class=\"math-inline\">\\(AX=B\\)</span> 可对 <span class=\"math-inline\">\\((A\\mid B)\\)</span> 作初等行变换化为 <span class=\"math-inline\">\\((E\\mid A^{-1}B)\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>用初等行变换求 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix}\\)</span> 的逆：</p>\n<div class=\"math-display\">$$\n\\left(\\begin{array}{cc|cc}1&amp;2&amp;1&amp;0\\\\0&amp;1&amp;0&amp;1\\end{array}\\right)\n\\xrightarrow{r_1-2r_2}\n\\left(\\begin{array}{cc|cc}1&amp;0&amp;1&amp;-2\\\\0&amp;1&amp;0&amp;1\\end{array}\\right),\n$$</div>\n<p>故 <span class=\"math-inline\">\\(A^{-1}=\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix}\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>用 <span class=\"math-inline\">\\((A\\mid E)\\to(E\\mid A^{-1})\\)</span> 求逆时，<strong>只能使用初等行变换</strong>，不能混用列变换。</li><li>倍乘操作中的 <span class=\"math-inline\">\\(k\\)</span> 必须非零；行阶梯形不要求主元为 <span class=\"math-inline\">\\(1\\)</span>，行最简形才要求。</li><li>矩阵等价允许行列变换都用，而解线性方程组只用行变换。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>初等变换：对换、非零数乘、倍加；矩阵等价 <span class=\"math-inline\">\\(\\sim\\)</span>。</li><li>行阶梯形 → 行最简形 → 标准形 <span class=\"math-inline\">\\(\\operatorname{diag}(E_r,O)\\)</span>。</li><li>初等矩阵：左乘对应行变换，右乘对应列变换；<span class=\"math-inline\">\\((A\\mid E)\\to(E\\mid A^{-1})\\)</span>。</li></ul>",
          "questions": [
            {
              "id": "ch03-s1-kp1-01",
              "chapter": 3,
              "section": 1,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "下列对矩阵的行变换中，不属于初等行变换的是（ ）。",
              "options": [
                "$r_1\\leftrightarrow r_2$",
                "$r_1\\times3$",
                "$r_1+2r_2$",
                "$r_1\\times0$"
              ],
              "answer": [
                3
              ],
              "explanation": "初等倍乘变换要求乘数 $k\\ne0$；把某一行乘以 $0$ 会丢失信息，不是初等变换。交换、倍乘非零数、倍加都是初等行变换。"
            },
            {
              "id": "ch03-s1-kp1-02",
              "chapter": 3,
              "section": 1,
              "kp": 1,
              "type": "single",
              "difficulty": 2,
              "stem": "两个同型矩阵 $A,B$ 等价是指（ ）。",
              "options": [
                "$A$ 经过有限次初等变换能变成 $B$",
                "$A=B$",
                "存在可逆矩阵 $P$，使 $AP=B$",
                "$A$ 与 $B$ 的每个对应元素都互为相反数"
              ],
              "answer": [
                0
              ],
              "explanation": "矩阵等价的定义：如果矩阵 $A$ 经过有限次初等变换变成 $B$，就称 $A$ 与 $B$ 等价，记作 $A\\sim B$。"
            },
            {
              "id": "ch03-s1-kp2-01",
              "chapter": 3,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "下列关于行最简形矩阵的说法正确的是（ ）。",
              "options": [
                "行最简形的主元可以是任意非零数",
                "行最简形要求每个非零行主元为 $1$，且主元所在列其余元素全为 $0$",
                "行阶梯形一定就是行最简形",
                "行最简形的元素只能是 $0$ 或 $1$"
              ],
              "answer": [
                1
              ],
              "explanation": "行最简形要求是行阶梯形，且每个非零行的主元为 $1$，主元所在列的其他元素均为 $0$。"
            },
            {
              "id": "ch03-s1-kp3-01",
              "chapter": 3,
              "section": 1,
              "kp": 3,
              "type": "single",
              "difficulty": 1,
              "stem": "对矩阵 $A$ 施行一次初等行变换，相当于在 $A$ 的（ ）乘以相应的初等矩阵。",
              "options": [
                "左边",
                "右边",
                "上方",
                "转置"
              ],
              "answer": [
                0
              ],
              "explanation": "左乘初等矩阵对应初等行变换，右乘初等矩阵对应初等列变换。"
            },
            {
              "id": "ch03-s1-kp3-02",
              "chapter": 3,
              "section": 1,
              "kp": 3,
              "type": "single",
              "difficulty": 1,
              "stem": "用初等行变换求可逆矩阵 $A$ 的逆矩阵时，把 $(A\\mid E)$ 化为（ ）。",
              "options": [
                "$(E\\mid A^{-1})$",
                "$(A^{-1}\\mid E)$",
                "$(E\\mid A)$",
                "$(A\\mid A^T)$"
              ],
              "answer": [
                0
              ],
              "explanation": "对 $(A\\mid E)$ 作初等行变换，把左边化为 $E$，右边 $E$ 就变成了 $A^{-1}$，即 $(E\\mid A^{-1})$。"
            }
          ],
          "source": "content/ch03/s01.md"
        },
        {
          "id": "ch03-s2",
          "num": 2,
          "title": "矩阵的秩",
          "pages": "p.66–71",
          "hours": 2.5,
          "kps": [
            {
              "idx": 1,
              "title": "k 阶子式与秩的定义",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "初等变换求秩",
              "anchor": "kp-2"
            },
            {
              "idx": 3,
              "title": "秩的性质",
              "anchor": "kp-3"
            }
          ],
          "html": "<h1 class=\"md-h1\">3.2 矩阵的秩</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解 <span class=\"math-inline\">\\(k\\)</span> 阶子式与矩阵的秩的定义</li><li>会用初等行变换把矩阵化为行阶梯形求秩</li><li>掌握秩的常用性质与不等式</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>k 阶子式与秩的定义</h2>\n<p>在 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵 <span class=\"math-inline\">\\(A\\)</span> 中，任取 <span class=\"math-inline\">\\(k\\)</span> 行与 <span class=\"math-inline\">\\(k\\)</span> 列（<span class=\"math-inline\">\\(k\\le\\min(m,n)\\)</span>），位于这些行列交叉处的 <span class=\"math-inline\">\\(k^2\\)</span> 个元素按原来的相对位置构成的 <span class=\"math-inline\">\\(k\\)</span> 阶行列式，称为 <span class=\"math-inline\">\\(A\\)</span> 的一个 <strong><span class=\"math-inline\">\\(k\\)</span> 阶子式</strong>。</p>\n<p>若 <span class=\"math-inline\">\\(A\\)</span> 中有一个 <span class=\"math-inline\">\\(r\\)</span> 阶子式 <span class=\"math-inline\">\\(D\\ne0\\)</span>，且所有 <span class=\"math-inline\">\\(r+1\\)</span> 阶子式全为 <span class=\"math-inline\">\\(0\\)</span>（若存在），则称 <span class=\"math-inline\">\\(D\\)</span> 为最高阶非零子式，<span class=\"math-inline\">\\(r\\)</span> 称为 <span class=\"math-inline\">\\(A\\)</span> 的<strong>秩</strong>，记作 <span class=\"math-inline\">\\(R(A)\\)</span>。规定零矩阵的秩 <span class=\"math-inline\">\\(R(O)=0\\)</span>。</p>\n<p>由定义可得：</p>\n<ul><li>对 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵 <span class=\"math-inline\">\\(A\\)</span>，<span class=\"math-inline\">\\(0\\le R(A)\\le\\min(m,n)\\)</span>；</li><li><span class=\"math-inline\">\\(n\\)</span> 阶方阵 <span class=\"math-inline\">\\(A\\)</span>：<span class=\"math-inline\">\\(R(A)=n\\iff|A|\\ne0\\iff A\\)</span> 可逆（满秩矩阵）；</li><li><span class=\"math-inline\">\\(|A|=0\\iff R(A)&lt;n\\)</span>（降秩矩阵、奇异矩阵）；</li><li><span class=\"math-inline\">\\(R(A^T)=R(A)\\)</span>（子式转置不改变行列式的值）。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>求 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2&amp;3\\\\2&amp;4&amp;6\\end{pmatrix}\\)</span> 的秩。</p>\n<p>二阶子式 <span class=\"math-inline\">\\(\\begin{vmatrix}1&amp;2\\\\2&amp;4\\end{vmatrix}=0\\)</span>，但存在非零一阶子式（如 <span class=\"math-inline\">\\(1\\)</span>），故 <span class=\"math-inline\">\\(R(A)=1\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>初等变换求秩</h2>\n<p><strong>定理</strong>：初等变换不改变矩阵的秩，即若 <span class=\"math-inline\">\\(A\\sim B\\)</span>，则 <span class=\"math-inline\">\\(R(A)=R(B)\\)</span>。更一般地，若 <span class=\"math-inline\">\\(P,Q\\)</span> 可逆，则 <span class=\"math-inline\">\\(R(PAQ)=R(A)\\)</span>。</p>\n<p>由此得到求秩的实用方法：把矩阵用<strong>初等行变换</strong>化为行阶梯形，行阶梯形中<strong>非零行的行数</strong>就是矩阵的秩。这也是定义中“最高阶非零子式的阶数”的简便算法。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>求 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2&amp;-1\\\\2&amp;4&amp;-2\\\\3&amp;6&amp;-3\\end{pmatrix}\\)</span> 的秩。</p>\n<p>作 <span class=\"math-inline\">\\(r_2-2r_1\\)</span>、<span class=\"math-inline\">\\(r_3-3r_1\\)</span>：</p>\n<div class=\"math-display\">$$\nA\\to\\begin{pmatrix}1&amp;2&amp;-1\\\\0&amp;0&amp;0\\\\0&amp;0&amp;0\\end{pmatrix},\n$$</div>\n<p>非零行只有 <span class=\"math-inline\">\\(1\\)</span> 行，所以 <span class=\"math-inline\">\\(R(A)=1\\)</span>。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>秩的性质</h2>\n<p>常用性质（设 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵）：</p>\n<ol><li><span class=\"math-inline\">\\(R(A)=0\\iff A=O\\)</span>；</li><li><span class=\"math-inline\">\\(R(A^T)=R(A)\\)</span>；</li><li>若 <span class=\"math-inline\">\\(k\\ne0\\)</span>，<span class=\"math-inline\">\\(R(kA)=R(A)\\)</span>；</li><li><span class=\"math-inline\">\\(R(A+B)\\le R(A)+R(B)\\)</span>；</li><li><span class=\"math-inline\">\\(R(AB)\\le\\min\\{R(A),R(B)\\}\\)</span>；</li><li>若 <span class=\"math-inline\">\\(P,Q\\)</span> 可逆，<span class=\"math-inline\">\\(R(PAQ)=R(A)\\)</span>；</li><li>若 <span class=\"math-inline\">\\(A\\)</span> 为列满秩矩阵（<span class=\"math-inline\">\\(R(A)=n\\)</span>）且 <span class=\"math-inline\">\\(AB=O\\)</span>，则 <span class=\"math-inline\">\\(B=O\\)</span>。</li></ol>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(3\\)</span> 阶矩阵，<span class=\"math-inline\">\\(R(A)=2\\)</span>，<span class=\"math-inline\">\\(P,Q\\)</span> 为 <span class=\"math-inline\">\\(3\\)</span> 阶可逆矩阵，求 <span class=\"math-inline\">\\(R(PAQ)\\)</span>。</p>\n<p>可逆矩阵不改变秩：<span class=\"math-inline\">\\(R(PAQ)=R(A)=2\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>秩是最高阶<strong>非零子式</strong>的阶数，不是非零元素的个数。</li><li>行阶梯形（不要求主元为 <span class=\"math-inline\">\\(1\\)</span>）的非零行数就是秩；不必化为行最简形。</li><li><span class=\"math-inline\">\\(R(A+B)\\)</span> 一般不等于 <span class=\"math-inline\">\\(R(A)+R(B)\\)</span>，只有不等式；<span class=\"math-inline\">\\(R(A)=R(B)\\)</span> 也不能推出 <span class=\"math-inline\">\\(A=B\\)</span>。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>秩：最高阶非零子式的阶数；<span class=\"math-inline\">\\(0\\le R(A)\\le\\min(m,n)\\)</span>。</li><li>初等变换不改变秩，行阶梯形非零行数 = 秩。</li><li>常用不等式：<span class=\"math-inline\">\\(R(A+B)\\le R(A)+R(B)\\)</span>，<span class=\"math-inline\">\\(R(AB)\\le\\min\\{R(A),R(B)\\}\\)</span>。</li></ul>",
          "questions": [
            {
              "id": "ch03-s2-kp1-01",
              "chapter": 3,
              "section": 2,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "$3$ 阶方阵 $A$ 的秩 $R(A)=3$ 的充要条件是（ ）。",
              "options": [
                "$|A|\\ne0$",
                "$|A|=0$",
                "$|A|=1$",
                "$R(A^T)\\le2$"
              ],
              "answer": [
                0
              ],
              "explanation": "$n$ 阶方阵满秩 $\\iff R(A)=n\\iff|A|\\ne0\\iff A$ 可逆。"
            },
            {
              "id": "ch03-s2-kp1-02",
              "chapter": 3,
              "section": 2,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A$ 为 $4\\times5$ 矩阵，则 $R(A)$ 的最大可能值是（ ）。",
              "options": [
                "4",
                "5",
                "9",
                "20"
              ],
              "answer": [
                0
              ],
              "explanation": "$R(A)\\le\\min(m,n)=\\min(4,5)=4$。"
            },
            {
              "id": "ch03-s2-kp2-01",
              "chapter": 3,
              "section": 2,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "矩阵 $A=\\begin{pmatrix}1&2&-1\\\\2&4&-2\\\\3&6&-3\\end{pmatrix}$ 的秩为 ____。",
              "answer": [
                "1"
              ],
              "explanation": "作 $r_2-2r_1$、$r_3-3r_1$ 得第二、三行全为零，非零行只有 1 行，故 $R(A)=1$。"
            },
            {
              "id": "ch03-s2-kp3-01",
              "chapter": 3,
              "section": 2,
              "kp": 3,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A$ 为 $3\\times4$ 矩阵且 $R(A)=2$，则 $R(A^T)=$（ ）。",
              "options": [
                "$0$",
                "$2$",
                "$3$",
                "$4$"
              ],
              "answer": [
                1
              ],
              "explanation": "$R(A^T)=R(A)=2$。"
            },
            {
              "id": "ch03-s2-kp3-02",
              "chapter": 3,
              "section": 2,
              "kp": 3,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $A,B$ 为同阶方阵，则下列关系一定成立的是（ ）。",
              "options": [
                "$R(AB)\\le\\min\\{R(A),R(B)\\}$",
                "$R(A+B)=R(A)+R(B)$",
                "$R(AB)=\\min\\{R(A),R(B)\\}$",
                "$R(A-B)=R(A)-R(B)$"
              ],
              "answer": [
                0
              ],
              "explanation": "秩的乘积不等式：$R(AB)\\le\\min\\{R(A),R(B)\\}$；加法只有 $R(A+B)\\le R(A)+R(B)$，不一定取等号。"
            }
          ],
          "source": "content/ch03/s02.md"
        },
        {
          "id": "ch03-s3",
          "num": 3,
          "title": "线性方程组的解",
          "pages": "p.71–77",
          "hours": 3,
          "kps": [
            {
              "idx": 1,
              "title": "解的判定定理",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "求通解与含参数讨论",
              "anchor": "kp-2"
            },
            {
              "idx": 3,
              "title": "矩阵方程与秩的应用",
              "anchor": "kp-3"
            }
          ],
          "html": "<h1 class=\"md-h1\">3.3 线性方程组的解</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>掌握用系数矩阵、增广矩阵的秩判定线性方程组解的情况</li><li>会用行最简形求齐次与非齐次方程组的通解</li><li>会处理含参数方程组与矩阵方程有解性问题</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>解的判定定理</h2>\n<p>设 <span class=\"math-inline\">\\(n\\)</span> 元线性方程组 <span class=\"math-inline\">\\(Ax=b\\)</span>，系数矩阵 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(m\\times n\\)</span>，增广矩阵为 <span class=\"math-inline\">\\((A\\mid b)\\)</span>。</p>\n<p><strong>定理（解的判定）</strong>：</p>\n<ol><li><span class=\"math-inline\">\\(R(A)&lt;R(A\\mid b)\\)</span>：方程组<strong>无解</strong>；</li><li><span class=\"math-inline\">\\(R(A)=R(A\\mid b)=n\\)</span>：方程组有<strong>唯一解</strong>；</li><li><span class=\"math-inline\">\\(R(A)=R(A\\mid b)&lt;n\\)</span>：方程组有<strong>无穷多解</strong>，通解中含 <span class=\"math-inline\">\\(n-R(A)\\)</span> 个自由未知量。</li></ol>\n<p>对<strong>齐次</strong>线性方程组 <span class=\"math-inline\">\\(Ax=0\\)</span>：</p>\n<ul><li>一定有零解；</li><li>有非零解的充分必要条件是 <span class=\"math-inline\">\\(R(A)&lt;n\\)</span>（当 <span class=\"math-inline\">\\(m=n\\)</span> 时即 <span class=\"math-inline\">\\(|A|=0\\)</span>）；</li><li>有非零解时通解中包含 <span class=\"math-inline\">\\(n-R(A)\\)</span> 个任意常数。</li></ul>\n<p><strong>定理</strong>：<span class=\"math-inline\">\\(Ax=b\\)</span> 有解的充分必要条件是 <span class=\"math-inline\">\\(R(A)=R(A\\mid b)\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>判定方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\nx_1+x_2-x_3=1,\\\\\n2x_1+2x_2-2x_3=3\n\\end{cases}\n$$</div>\n<p>解的情况。</p>\n<p>增广矩阵</p>\n<div class=\"math-display\">$$\n\\left(\\begin{array}{ccc|c}1&amp;1&amp;-1&amp;1\\\\2&amp;2&amp;-2&amp;3\\end{array}\\right)\n\\xrightarrow{r_2-2r_1}\n\\left(\\begin{array}{ccc|c}1&amp;1&amp;-1&amp;1\\\\0&amp;0&amp;0&amp;1\\end{array}\\right).\n$$</div>\n<p><span class=\"math-inline\">\\(R(A)=1\\)</span>，<span class=\"math-inline\">\\(R(A\\mid b)=2\\)</span>，<span class=\"math-inline\">\\(R(A)&lt;R(A\\mid b)\\)</span>，故方程组无解。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>求通解与含参数讨论</h2>\n<h3 class=\"md-h3\">求通解的步骤</h3>\n<ol><li>写出增广矩阵 <span class=\"math-inline\">\\((A\\mid b)\\)</span>；</li><li>用初等行变换化为<strong>行最简形</strong>；</li><li>若 <span class=\"math-inline\">\\(R(A)&lt;R(A\\mid b)\\)</span>，无解；</li><li>否则写出对应的同解方程组，以主元所在列为基本变量，其余为自由未知量；</li><li>令自由未知量取任意常数，写出通解（非齐次方程组通解 = 一个特解 + 齐次组通解）。</li></ol>\n<h3 class=\"md-h3\">例题</h3>\n<p>解方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\nx_1+x_2+x_3=2,\\\\\nx_1+2x_2+x_3=4.\n\\end{cases}\n$$</div>\n<p>增广矩阵化为行最简形：</p>\n<div class=\"math-display\">$$\n\\left(\\begin{array}{ccc|c}1&amp;1&amp;1&amp;2\\\\1&amp;2&amp;1&amp;4\\end{array}\\right)\n\\xrightarrow{r_2-r_1}\n\\left(\\begin{array}{ccc|c}1&amp;1&amp;1&amp;2\\\\0&amp;1&amp;0&amp;2\\end{array}\\right)\n\\xrightarrow{r_1-r_2}\n\\left(\\begin{array}{ccc|c}1&amp;0&amp;1&amp;0\\\\0&amp;1&amp;0&amp;2\\end{array}\\right).\n$$</div>\n<p><span class=\"math-inline\">\\(R(A)=R(A\\mid b)=2&lt;3\\)</span>，自由未知量 <span class=\"math-inline\">\\(x_3\\)</span>。同解方程组为 <span class=\"math-inline\">\\(x_1=-x_3\\)</span>，<span class=\"math-inline\">\\(x_2=2\\)</span>，通解</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}\n=\\begin{pmatrix}0\\\\2\\\\0\\end{pmatrix}+c\\begin{pmatrix}-1\\\\0\\\\1\\end{pmatrix},\\qquad c\\in\\mathbb R.\n$$</div>\n<h3 class=\"md-h3\">含参数讨论</h3>\n<p>遇到参数 <span class=\"math-inline\">\\(t\\)</span> 时：先对增广矩阵作行变换，再根据 <span class=\"math-inline\">\\(R(A)\\)</span> 与 <span class=\"math-inline\">\\(R(A\\mid b)\\)</span> 是否相等以及是否等于 <span class=\"math-inline\">\\(n\\)</span> 分类讨论。特别注意使某些主元为零的参数值，需要单独讨论。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>矩阵方程与秩的应用</h2>\n<ul><li>矩阵方程 <span class=\"math-inline\">\\(AX=B\\)</span> 有解的充分必要条件是 <span class=\"math-inline\">\\(R(A)=R(A,B)\\)</span>（把 <span class=\"math-inline\">\\(B\\)</span> 的列并到 <span class=\"math-inline\">\\(A\\)</span> 后比较秩）；</li><li>若 <span class=\"math-inline\">\\(A\\)</span> 可逆，则 <span class=\"math-inline\">\\(X=A^{-1}B\\)</span> 唯一；用 <span class=\"math-inline\">\\((A\\mid B)\\xrightarrow{\\text{行变换}}(E\\mid A^{-1}B)\\)</span> 可直接求出。</li><li>秩不等式：<span class=\"math-inline\">\\(R(AB)\\le\\min\\{R(A),R(B)\\}\\)</span>；若 <span class=\"math-inline\">\\(A\\)</span> 为列满秩，则 <span class=\"math-inline\">\\(R(AB)=R(B)\\)</span>。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2\\\\2&amp;4\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(B=\\begin{pmatrix}1\\\\3\\end{pmatrix}\\)</span>，判断 <span class=\"math-inline\">\\(AX=B\\)</span> 是否有解。</p>\n<p><span class=\"math-inline\">\\(R(A)=1\\)</span>，而 <span class=\"math-inline\">\\((A,B)=\\begin{pmatrix}1&amp;2&amp;1\\\\2&amp;4&amp;3\\end{pmatrix}\\)</span> 经 <span class=\"math-inline\">\\(r_2-2r_1\\)</span> 得第二行 <span class=\"math-inline\">\\((0,0,1)\\)</span>，<span class=\"math-inline\">\\(R(A,B)=2\\)</span>，两者不相等，故无解。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>齐次方程组永远有零解；“有解”不等同于“有非零解”。</li><li>判断有无解看 <span class=\"math-inline\">\\(R(A)\\)</span> 与 <span class=\"math-inline\">\\(R(A\\mid b)\\)</span>；判断唯一还是无穷多解再看是否等于未知量个数 <span class=\"math-inline\">\\(n\\)</span>。</li><li>通解中任意常数的个数等于 <span class=\"math-inline\">\\(n-R(A)\\)</span>，不是 <span class=\"math-inline\">\\(m-R(A)\\)</span>。</li><li>解方程组只能用初等<strong>行</strong>变换。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>判定：<span class=\"math-inline\">\\(R(A)&lt;R(A,b)\\)</span> 无解；<span class=\"math-inline\">\\(R(A)=R(A,b)=n\\)</span> 唯一解；<span class=\"math-inline\">\\(R(A)=R(A,b)&lt;n\\)</span> 无穷多解。</li><li>齐次 <span class=\"math-inline\">\\(Ax=0\\)</span> 有非零解 <span class=\"math-inline\">\\(\\iff R(A)&lt;n\\)</span>。</li><li>通解：行最简形 + 自由未知量；<span class=\"math-inline\">\\(AX=B\\)</span> 有解 <span class=\"math-inline\">\\(\\iff R(A)=R(A,B)\\)</span>。</li></ul>",
          "questions": [
            {
              "id": "ch03-s3-kp1-01",
              "chapter": 3,
              "section": 3,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "$n$ 元线性方程组 $Ax=b$ 有解的充分必要条件是（ ）。",
              "options": [
                "$R(A)=R(A\\mid b)$",
                "$R(A)<R(A\\mid b)$",
                "$R(A)=n$",
                "$R(A)=0$"
              ],
              "answer": [
                0
              ],
              "explanation": "定理：$Ax=b$ 有解 $\\iff R(A)=R(A\\mid b)$。"
            },
            {
              "id": "ch03-s3-kp1-02",
              "chapter": 3,
              "section": 3,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "$n$ 元齐次线性方程组 $Ax=0$ 有非零解的充分必要条件是（ ）。",
              "options": [
                "$R(A)<n$",
                "$R(A)=n$",
                "$R(A)>n$",
                "$R(A)=0$"
              ],
              "answer": [
                0
              ],
              "explanation": "齐次方程组总有零解；有非零解 $\\iff$ 解不唯一 $\\iff R(A)<n$。"
            },
            {
              "id": "ch03-s3-kp2-01",
              "chapter": 3,
              "section": 3,
              "kp": 2,
              "type": "fill",
              "difficulty": 1,
              "stem": "方程组 $\\begin{cases}x+y=5,\\\\ 2x-y=4\\end{cases}$ 的解中 $x=$ ____。",
              "answer": [
                "3"
              ],
              "explanation": "两式相加得 $3x=9$，故 $x=3$，进而 $y=2$。"
            },
            {
              "id": "ch03-s3-kp2-02",
              "chapter": 3,
              "section": 3,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $A$ 为 $3\\times5$ 矩阵，且 $R(A)=R(A,b)=2$，则 $Ax=b$ 的通解中含自由未知量的个数为（ ）。",
              "options": [
                "1",
                "2",
                "3",
                "5"
              ],
              "answer": [
                2
              ],
              "explanation": "自由未知量个数为 $n-R(A)=5-2=3$。"
            },
            {
              "id": "ch03-s3-kp2-03",
              "chapter": 3,
              "section": 3,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "若线性方程组的增广矩阵化为 $\\left(\\begin{array}{ccc|c}1&0&2&1\\\\0&1&-1&2\\\\0&0&0&0\\end{array}\\right)$，则其通解中自由未知量的个数为 ____。",
              "answer": [
                "1"
              ],
              "explanation": "未知量个数 $n=3$，$R(A)=R(A,b)=2$，自由未知量个数为 $3-2=1$（取 $x_3$）。"
            },
            {
              "id": "ch03-s3-kp3-01",
              "chapter": 3,
              "section": 3,
              "kp": 3,
              "type": "single",
              "difficulty": 1,
              "stem": "矩阵方程 $AX=B$ 有解的充分必要条件是（ ）。",
              "options": [
                "$R(A)=R(A,B)$",
                "$R(A)=R(B)$",
                "$R(A)+R(B)=R(A,B)$",
                "$A$ 可逆"
              ],
              "answer": [
                0
              ],
              "explanation": "把 $B$ 的列并入 $A$，$AX=B$ 有解 $\\iff R(A)=R(A,B)$。"
            }
          ],
          "source": "content/ch03/s03.md"
        }
      ]
    },
    {
      "id": "ch04",
      "num": 4,
      "title": "向量组的线性相关性",
      "pages": "p.81–113",
      "hours": 15,
      "sections": [
        {
          "id": "ch04-s1",
          "num": 1,
          "title": "向量组及其线性组合",
          "pages": "p.81–87",
          "hours": 2,
          "kps": [
            {
              "idx": 1,
              "title": "n 维向量与线性表示",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "向量组等价与秩判定",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">4.1 向量组及其线性组合</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解 <span class=\"math-inline\">\\(n\\)</span> 维向量、向量组与线性组合</li><li>会把“线性表示”问题转化为矩阵方程与秩的判定</li><li>理解向量组等价及其秩的判定</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>n 维向量与线性表示</h2>\n<h3 class=\"md-h3\">向量与向量组</h3>\n<p><span class=\"math-inline\">\\(n\\)</span> 个有次序的数 <span class=\"math-inline\">\\(a_1,a_2,\\dots,a_n\\)</span> 所组成的数组称为 <strong><span class=\"math-inline\">\\(n\\)</span> 维向量</strong>，记作列向量 <span class=\"math-inline\">\\(a=(a_1,\\dots,a_n)^T\\)</span>（也可写为行向量）。若干个同维数的列向量（或同行数的行向量）组成的集合叫做<strong>向量组</strong>。</p>\n<h3 class=\"md-h3\">线性组合与线性表示</h3>\n<p>给定向量组 <span class=\"math-inline\">\\(A:a_1,a_2,\\dots,a_m\\)</span> 及向量 <span class=\"math-inline\">\\(b\\)</span>，若存在数 <span class=\"math-inline\">\\(k_1,\\dots,k_m\\)</span> 使</p>\n<div class=\"math-display\">$$\nb=k_1a_1+k_2a_2+\\cdots+k_ma_m,\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(b\\)</span> 是向量组 <span class=\"math-inline\">\\(A\\)</span> 的<strong>线性组合</strong>，也称 <span class=\"math-inline\">\\(b\\)</span> 能由向量组 <span class=\"math-inline\">\\(A\\)</span> <strong>线性表示</strong>。</p>\n<p>把向量按列排成矩阵 <span class=\"math-inline\">\\(A=(a_1,a_2,\\dots,a_m)\\)</span>，则上式等价于线性方程组</p>\n<div class=\"math-display\">$$\nAx=b,\\qquad x=(k_1,\\dots,k_m)^T.\n$$</div>\n<p><strong>定理1</strong>：向量 <span class=\"math-inline\">\\(b\\)</span> 能由向量组 <span class=\"math-inline\">\\(A\\)</span> 线性表示的充分必要条件是</p>\n<div class=\"math-display\">$$\nR(A)=R(A,b).\n$$</div>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(b=\\begin{pmatrix}3\\\\4\\end{pmatrix}\\)</span> 能否由 <span class=\"math-inline\">\\(a_1=\\begin{pmatrix}1\\\\2\\end{pmatrix},a_2=\\begin{pmatrix}1\\\\1\\end{pmatrix}\\)</span> 线性表示。</p>\n<p><span class=\"math-inline\">\\(|A|=\\begin{vmatrix}1&amp;1\\\\2&amp;1\\end{vmatrix}=-1\\ne0\\)</span>，故 <span class=\"math-inline\">\\(R(A)=2\\)</span>；<span class=\"math-inline\">\\((A,b)\\)</span> 是 <span class=\"math-inline\">\\(2\\times3\\)</span> 矩阵，<span class=\"math-inline\">\\(R(A,b)=2\\)</span>，故 <span class=\"math-inline\">\\(R(A)=R(A,b)\\)</span>，可以线性表示。解 <span class=\"math-inline\">\\(Ax=b\\)</span> 得 <span class=\"math-inline\">\\(k_1=1,k_2=2\\)</span>，即 <span class=\"math-inline\">\\(b=a_1+2a_2\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>向量组等价与秩判定</h2>\n<h3 class=\"md-h3\">向量组的等价</h3>\n<p>设向量组 <span class=\"math-inline\">\\(A:a_1,\\dots,a_m\\)</span> 与 <span class=\"math-inline\">\\(B:b_1,\\dots,b_s\\)</span>。若 <span class=\"math-inline\">\\(B\\)</span> 中每个向量都能由 <span class=\"math-inline\">\\(A\\)</span> 线性表示，则称向量组 <span class=\"math-inline\">\\(B\\)</span> 能由向量组 <span class=\"math-inline\">\\(A\\)</span> 线性表示；若 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> 能互相线性表示，则称 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> <strong>等价</strong>。</p>\n<p><strong>定理2</strong>：向量组 <span class=\"math-inline\">\\(B\\)</span> 能由向量组 <span class=\"math-inline\">\\(A\\)</span> 线性表示的充分必要条件是</p>\n<div class=\"math-display\">$$\nR(A)=R(A,B),\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(R(A,B)\\)</span> 是把两组向量并在一起构成的矩阵的秩。</p>\n<p><strong>定理3</strong>：若向量组 <span class=\"math-inline\">\\(B\\)</span> 能由向量组 <span class=\"math-inline\">\\(A\\)</span> 线性表示，则 <span class=\"math-inline\">\\(R(B)\\le R(A)\\)</span>（秩越表示越小或不变）。</p>\n<h3 class=\"md-h3\">等价的两个判定</h3>\n<p>向量组 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> 等价 <span class=\"math-inline\">\\(\\iff\\)</span> 它们能互相线性表示 <span class=\"math-inline\">\\(\\iff\\)</span></p>\n<div class=\"math-display\">$$\nR(A)=R(B)=R(A,B).\n$$</div>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A:a_1=(1,0)^T,a_2=(0,1)^T\\)</span>，<span class=\"math-inline\">\\(B:b_1=(1,1)^T,b_2=(1,-1)^T\\)</span>。显然 <span class=\"math-inline\">\\(A\\)</span> 中向量可由 <span class=\"math-inline\">\\(B\\)</span> 线性表示（<span class=\"math-inline\">\\(e_1=\\frac12(b_1+b_2)\\)</span>，<span class=\"math-inline\">\\(e_2=\\frac12(b_1-b_2)\\)</span>），<span class=\"math-inline\">\\(B\\)</span> 也可由 <span class=\"math-inline\">\\(A\\)</span> 线性表示，故两组等价，<span class=\"math-inline\">\\(R(A)=R(B)=R(A,B)=2\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>线性表示中的系数不要求非零，也不要求唯一。</li><li>定理1中 <span class=\"math-inline\">\\(A\\)</span> 是向量组构成的矩阵（列向量），<span class=\"math-inline\">\\(R(A)=R(A,b)\\)</span> 比较的是系数矩阵与增广矩阵的秩。</li><li>向量组等价不是“含有相同向量”，而是能互相线性表示。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li><span class=\"math-inline\">\\(b\\)</span> 可由 <span class=\"math-inline\">\\(A\\)</span> 线性表示 <span class=\"math-inline\">\\(\\iff R(A)=R(A,b)\\)</span>。</li><li><span class=\"math-inline\">\\(B\\)</span> 可由 <span class=\"math-inline\">\\(A\\)</span> 线性表示 <span class=\"math-inline\">\\(\\iff R(A)=R(A,B)\\)</span>，从而 <span class=\"math-inline\">\\(R(B)\\le R(A)\\)</span>。</li><li><span class=\"math-inline\">\\(A,B\\)</span> 等价 <span class=\"math-inline\">\\(\\iff R(A)=R(B)=R(A,B)\\)</span>。</li></ul>",
          "questions": [
            {
              "id": "ch04-s1-kp1-01",
              "chapter": 4,
              "section": 1,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "向量 $b$ 能由向量组 $a_1,\\dots,a_m$ 线性表示的充分必要条件是（ ）。",
              "options": [
                "$R(A)=R(A,b)$",
                "$R(A)<R(A,b)$",
                "$R(A)=0$",
                "$b=0$"
              ],
              "answer": [
                0
              ],
              "explanation": "令 $A=(a_1,\\dots,a_m)$，则 $b$ 可由 $A$ 线性表示 $\\iff$ 方程组 $Ax=b$ 有解 $\\iff R(A)=R(A,b)$。"
            },
            {
              "id": "ch04-s1-kp1-02",
              "chapter": 4,
              "section": 1,
              "kp": 1,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $a_1=(1,0)^T,a_2=(0,1)^T,b=(2,3)^T$，则 $b$ 用 $a_1,a_2$ 线性表示为 $b=$ ____ $a_1+$ ____ $a_2$。（依次填两个系数，用逗号分隔，如 1,2）",
              "answer": [
                "2,3",
                "2，3"
              ],
              "explanation": "直接比较分量：$2a_1+3a_2=2(1,0)^T+3(0,1)^T=(2,3)^T=b$，所以两个系数依次为 $2,3$。"
            },
            {
              "id": "ch04-s1-kp2-01",
              "chapter": 4,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设向量组 $A$ 与 $B$ 等价，则下列条件中不是等价充要条件的是（ ）。",
              "options": [
                "$A$ 能由 $B$ 线性表示且 $B$ 能由 $A$ 线性表示",
                "$R(A)=R(B)=R(A,B)$",
                "$R(A)=R(B)$ 且 $R(A,B)=R(A)$",
                "$R(A)=R(B)$"
              ],
              "answer": [
                3
              ],
              "explanation": "两向量组等价的充要条件是 $R(A)=R(B)=R(A,B)$，或者它们能互相线性表示；仅 $R(A)=R(B)$ 不能保证两组互相表示（例如向量组 $\\{(1,0)^T\\}$ 与 $\\{(0,1)^T\\}$ 的秩都为 $1$，但互相不能线性表示）。"
            },
            {
              "id": "ch04-s1-kp2-02",
              "chapter": 4,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "若向量组 $B$ 能由向量组 $A$ 线性表示，则（ ）。",
              "options": [
                "$R(B)\\le R(A)$",
                "$R(B)\\ge R(A)$",
                "$R(B)=R(A)$",
                "$R(B)=0$"
              ],
              "answer": [
                0
              ],
              "explanation": "定理3：$B$ 能由 $A$ 线性表示，则 $R(B)\\le R(A)$。"
            }
          ],
          "source": "content/ch04/s01.md"
        },
        {
          "id": "ch04-s2",
          "num": 2,
          "title": "向量组的线性相关性",
          "pages": "p.87–91",
          "hours": 2.5,
          "kps": [
            {
              "idx": 1,
              "title": "线性相关与线性无关",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "相关性判定与性质",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">4.2 向量组的线性相关性</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解线性相关与线性无关的定义</li><li>会用矩阵的秩判断向量组的相关性</li><li>掌握相关性的常用性质与证明思路</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>线性相关与线性无关</h2>\n<p>给定向量组 <span class=\"math-inline\">\\(A:a_1,a_2,\\dots,a_m\\)</span>，若存在<strong>不全为零</strong>的数 <span class=\"math-inline\">\\(k_1,\\dots,k_m\\)</span>，使</p>\n<div class=\"math-display\">$$\nk_1a_1+k_2a_2+\\cdots+k_ma_m=0,\n$$</div>\n<p>则称向量组 <span class=\"math-inline\">\\(A\\)</span> <strong>线性相关</strong>；否则（只有 <span class=\"math-inline\">\\(k_1=\\cdots=k_m=0\\)</span> 时等式才成立）称 <span class=\"math-inline\">\\(A\\)</span> <strong>线性无关</strong>。</p>\n<p>直观理解：</p>\n<ul><li>线性相关：至少有一个向量能由其余向量线性表示（“有多余的向量”）；</li><li>线性无关：每个向量都不能由其余向量线性表示（“彼此独立”）。</li></ul>\n<h3 class=\"md-h3\">基本结论</h3>\n<ul><li>单个向量：零向量线性相关，非零向量线性无关；</li><li>两个向量线性相关 <span class=\"math-inline\">\\(\\iff\\)</span> 它们的分量成比例；</li><li>含有零向量的向量组一定线性相关；</li><li><span class=\"math-inline\">\\(m\\)</span> 个 <span class=\"math-inline\">\\(n\\)</span> 维向量，若 <span class=\"math-inline\">\\(m&gt;n\\)</span>，则一定线性相关（向量个数多于维数）。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(a_1=(1,2,3)^T,a_2=(2,4,6)^T\\)</span> 的相关性。</p>\n<p><span class=\"math-inline\">\\(a_2=2a_1\\)</span>，故 <span class=\"math-inline\">\\(2a_1-a_2=0\\)</span>，系数 <span class=\"math-inline\">\\(2,-1\\)</span> 不全为零，所以线性相关。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>相关性判定与性质</h2>\n<h3 class=\"md-h3\">秩判定</h3>\n<p>把 <span class=\"math-inline\">\\(m\\)</span> 个 <span class=\"math-inline\">\\(n\\)</span> 维列向量排成矩阵 <span class=\"math-inline\">\\(A=(a_1,\\dots,a_m)\\)</span>（<span class=\"math-inline\">\\(n\\times m\\)</span>）。齐次方程 <span class=\"math-inline\">\\(Ax=0\\)</span> 即</p>\n<div class=\"math-display\">$$\nx_1a_1+\\cdots+x_ma_m=0.\n$$</div>\n<p>由齐次方程组理论： <strong>定理4</strong>：向量组 <span class=\"math-inline\">\\(A\\)</span> 线性相关 <span class=\"math-inline\">\\(\\iff R(A)&lt;m\\)</span>；线性无关 <span class=\"math-inline\">\\(\\iff R(A)=m\\)</span>。</p>\n<p>也就是说，判断 <span class=\"math-inline\">\\(m\\)</span> 个列向量是否线性无关，只需看矩阵的秩是否等于向量个数 <span class=\"math-inline\">\\(m\\)</span>。</p>\n<h3 class=\"md-h3\">常用性质</h3>\n<ol><li>若 <span class=\"math-inline\">\\(A\\)</span> 线性相关，则任意包含 <span class=\"math-inline\">\\(A\\)</span> 的更大向量组也线性相关；等价地，线性无关组的任意部分组也线性无关。</li><li>若 <span class=\"math-inline\">\\(a_1,\\dots,a_m\\)</span> 线性无关，而 <span class=\"math-inline\">\\(a_1,\\dots,a_m,b\\)</span> 线性相关，则 <span class=\"math-inline\">\\(b\\)</span> 可由 <span class=\"math-inline\">\\(a_1,\\dots,a_m\\)</span> 线性表示，且表示方式唯一。</li><li><span class=\"math-inline\">\\(m\\)</span> 个 <span class=\"math-inline\">\\(n\\)</span> 维向量，当 <span class=\"math-inline\">\\(m&gt;n\\)</span> 时必线性相关；特别地，<span class=\"math-inline\">\\(n+1\\)</span> 个 <span class=\"math-inline\">\\(n\\)</span> 维向量必线性相关。</li><li>向量组线性无关 <span class=\"math-inline\">\\(\\iff\\)</span> 它对应的齐次方程组只有零解。</li></ol>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(a_1=(1,0,1)^T,a_2=(0,1,1)^T,a_3=(1,1,2)^T\\)</span> 的线性相关性。</p>\n<p>构造矩阵 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;0&amp;1\\\\0&amp;1&amp;1\\\\1&amp;1&amp;2\\end{pmatrix}\\)</span>，作 <span class=\"math-inline\">\\(r_3-r_1-r_2\\)</span> 得第三行 <span class=\"math-inline\">\\((0,0,0)\\)</span>，故 <span class=\"math-inline\">\\(R(A)=2&lt;3\\)</span>，线性相关。观察得 <span class=\"math-inline\">\\(a_3=a_1+a_2\\)</span>。</p>\n<h3 class=\"md-h3\">例题（含参数）</h3>\n<p>问 <span class=\"math-inline\">\\(t\\)</span> 取何值时，<span class=\"math-inline\">\\(a_1=(1,1,1)^T,a_2=(1,2,3)^T,a_3=(1,3,t)^T\\)</span> 线性相关？</p>\n<p>计算 <span class=\"math-inline\">\\(\\det(a_1,a_2,a_3)=\\begin{vmatrix}1&amp;1&amp;1\\\\1&amp;2&amp;3\\\\1&amp;3&amp;t\\end{vmatrix}=\\begin{vmatrix}1&amp;1&amp;1\\\\0&amp;1&amp;2\\\\0&amp;2&amp;t-1\\end{vmatrix}=t-1-4=t-5\\)</span>。 线性相关 <span class=\"math-inline\">\\(\\iff\\)</span> 行列式为 <span class=\"math-inline\">\\(0\\iff t=5\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>“线性相关”要求存在不全为零的系数，不是全为零。</li><li>定理4 中 <span class=\"math-inline\">\\(m\\)</span> 是向量个数，<span class=\"math-inline\">\\(R(A)=m\\)</span> 表示列满秩；不要把 <span class=\"math-inline\">\\(n\\)</span> 与 <span class=\"math-inline\">\\(m\\)</span> 混用。</li><li>部分组相关则整体相关；整体无关则部分无关；但整体相关不能推出任意部分组相关。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>定义：存在不全为零的系数使线性组合为零。</li><li>判定：<span class=\"math-inline\">\\(m\\)</span> 个向量线性相关 <span class=\"math-inline\">\\(\\iff R(A)&lt;m\\)</span>；线性无关 <span class=\"math-inline\">\\(\\iff R(A)=m\\)</span>。</li><li>性质：部分与整体、添加向量、<span class=\"math-inline\">\\(m&gt;n\\)</span> 必相关。</li></ul>",
          "questions": [
            {
              "id": "ch04-s2-kp1-01",
              "chapter": 4,
              "section": 2,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "下列向量组中，一定线性相关的是（ ）。",
              "options": [
                "单个非零向量",
                "两个分量不成比例的向量",
                "含有零向量的向量组",
                "线性无关组的任意部分组"
              ],
              "answer": [
                2
              ],
              "explanation": "含有零向量的向量组一定线性相关；其余情形未必：两个非零且不成比例的向量线性无关。"
            },
            {
              "id": "ch04-s2-kp1-02",
              "chapter": 4,
              "section": 2,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "$3$ 个 $2$ 维向量一定（ ）。",
              "options": [
                "线性无关",
                "线性相关",
                "可能无关",
                "以上都不对"
              ],
              "answer": [
                1
              ],
              "explanation": "$m$ 个 $n$ 维向量当 $m>n$ 时必线性相关；这里 $3>2$。"
            },
            {
              "id": "ch04-s2-kp2-01",
              "chapter": 4,
              "section": 2,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $A$ 为 $n\\times m$ 矩阵，其 $m$ 个列向量记为 $a_1,\\dots,a_m$，则 $a_1,\\dots,a_m$ 线性无关的充分必要条件是（ ）。",
              "options": [
                "$R(A)<m$",
                "$R(A)=m$",
                "$R(A)=n$",
                "$|A|=0$"
              ],
              "answer": [
                1
              ],
              "explanation": "定理4：$m$ 个列向量线性相关 $\\iff R(A)<m$；线性无关 $\\iff R(A)=m$。"
            },
            {
              "id": "ch04-s2-kp2-02",
              "chapter": 4,
              "section": 2,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "若向量组 $a_1,a_2,a_3$ 线性无关，则下列说法正确的是（ ）。",
              "options": [
                "$a_1,a_2$ 线性无关",
                "$a_1,a_2,a_3,a_4$ 一定线性无关",
                "$2a_1,a_2,a_3$ 一定线性相关",
                "$a_1,a_2,a_3$ 中必有一个向量是其余向量的线性组合"
              ],
              "answer": [
                0
              ],
              "explanation": "线性无关组的任意部分组都线性无关；添加向量可能仍无关，也可能相关；整体无关不能推出整体加向量仍无关。"
            },
            {
              "id": "ch04-s2-kp2-03",
              "chapter": 4,
              "section": 2,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "当 $t=$ ____ 时，向量组 $a_1=(1,1,1)^T,a_2=(1,2,3)^T,a_3=(1,3,t)^T$ 线性相关。",
              "answer": [
                "5"
              ],
              "explanation": "三向量线性相关 $\\iff\\det(a_1,a_2,a_3)=0$。计算得行列式 $=t-5$，令其为 $0$ 得 $t=5$。"
            }
          ],
          "source": "content/ch04/s02.md"
        },
        {
          "id": "ch04-s3",
          "num": 3,
          "title": "向量组的秩",
          "pages": "p.91–96",
          "hours": 2.5,
          "kps": [
            {
              "idx": 1,
              "title": "最大无关组与向量组的秩",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "矩阵的秩与向量组的秩",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">4.3 向量组的秩</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解最大线性无关组与向量组的秩</li><li>掌握矩阵的秩与列（行）向量组的秩之间的关系</li><li>会求向量组的最大无关组并用它表示其余向量</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>最大无关组与向量组的秩</h2>\n<p>设向量组 <span class=\"math-inline\">\\(A:a_1,\\dots,a_m\\)</span>，若在 <span class=\"math-inline\">\\(A\\)</span> 中存在 <span class=\"math-inline\">\\(r\\)</span> 个向量 <span class=\"math-inline\">\\(a_{i_1},\\dots,a_{i_r}\\)</span> 满足：</p>\n<ol><li><span class=\"math-inline\">\\(a_{i_1},\\dots,a_{i_r}\\)</span> 线性无关；</li><li><span class=\"math-inline\">\\(A\\)</span> 中任一向量都能由它们线性表示；</li></ol>\n<p>则称这 <span class=\"math-inline\">\\(r\\)</span> 个向量是 <span class=\"math-inline\">\\(A\\)</span> 的一个<strong>最大线性无关组</strong>（最大无关组），<span class=\"math-inline\">\\(r\\)</span> 称为向量组 <span class=\"math-inline\">\\(A\\)</span> 的<strong>秩</strong>，记作 <span class=\"math-inline\">\\(R(A)\\)</span>（或 <span class=\"math-inline\">\\(R_A\\)</span>）。只含零向量的向量组没有最大无关组，规定秩为 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p>要点：</p>\n<ul><li>最大无关组一般<strong>不唯一</strong>，但所含向量个数（秩）是唯一的；</li><li>若向量组线性无关，则它自身就是一个最大无关组，秩等于向量个数；</li><li>两个最大无关组彼此等价；等价向量组的秩相等；</li><li>由 <span class=\"math-inline\">\\(a_1,\\dots,a_m\\)</span> 的线性组合得到的任一向量，都可由任一最大无关组线性表示，因此最大无关组所含向量个数等于向量组的秩。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>向量组 <span class=\"math-inline\">\\(a_1=(1,0,0)^T\\)</span>，<span class=\"math-inline\">\\(a_2=(0,1,0)^T\\)</span>，<span class=\"math-inline\">\\(a_3=(1,1,0)^T\\)</span>。<span class=\"math-inline\">\\(a_1,a_2\\)</span> 线性无关，且 <span class=\"math-inline\">\\(a_3=a_1+a_2\\)</span>，所以 <span class=\"math-inline\">\\(\\{a_1,a_2\\}\\)</span> 是最大无关组，向量组的秩为 <span class=\"math-inline\">\\(2\\)</span>。<span class=\"math-inline\">\\(\\{a_1,a_3\\}\\)</span> 也是最大无关组。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>矩阵的秩与向量组的秩</h2>\n<p><strong>定理6</strong>：矩阵的秩等于它的列向量组的秩，也等于它的行向量组的秩。</p>\n<div class=\"math-display\">$$\nR(A)=R(\\text{列向量组})=R(\\text{行向量组}).\n$$</div>\n<p>因此：</p>\n<ul><li>矩阵的秩 <span class=\"math-inline\">\\(R(A)\\)</span> 与向量组记号 <span class=\"math-inline\">\\(R(A)\\)</span> 在语境中是一致的；</li><li>求列向量组的最大无关组，可以对矩阵 <span class=\"math-inline\">\\(A=(a_1,\\dots,a_m)\\)</span> 作初等<strong>行</strong>变换化为行阶梯形，<strong>主元所在的列标</strong>对应的原来的列向量就是一个最大无关组；</li><li>行简化阶梯形的非零行向量（或者直接利用行空间）可以取作行向量组的最大无关组；</li><li>初等行变换不改变列向量之间的线性关系，所以其余列向量用最大无关组表示的系数，可以从行最简形直接读出。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>求向量组 <span class=\"math-inline\">\\(a_1=(1,2,0)^T,a_2=(0,1,1)^T,a_3=(1,3,1)^T,a_4=(2,3,-1)^T\\)</span> 的最大无关组与秩，并把其余向量用最大无关组表示。</p>\n<p>把向量作为列构造矩阵，行变换化为行最简形：</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}1&amp;0&amp;1&amp;2\\\\2&amp;1&amp;3&amp;3\\\\0&amp;1&amp;1&amp;-1\\end{pmatrix}\n\\to\\cdots\\to\n\\begin{pmatrix}1&amp;0&amp;1&amp;2\\\\0&amp;1&amp;1&amp;-1\\\\0&amp;0&amp;0&amp;0\\end{pmatrix}.\n$$</div>\n<p>主元在第 <span class=\"math-inline\">\\(1,2\\)</span> 列，所以 <span class=\"math-inline\">\\(\\{a_1,a_2\\}\\)</span> 是一个最大无关组，秩为 <span class=\"math-inline\">\\(2\\)</span>；且</p>\n<div class=\"math-display\">$$\na_3=a_1+a_2,\\qquad a_4=2a_1-a_2.\n$$</div>\n<h3 class=\"md-h3\">秩的不等式（向量组形式）</h3>\n<p>若向量组 <span class=\"math-inline\">\\(B\\)</span> 能由 <span class=\"math-inline\">\\(A\\)</span> 线性表示，则 <span class=\"math-inline\">\\(R(B)\\le R(A)\\)</span>；等价向量组秩相等。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>最大无关组不唯一，但秩唯一；答案可以有不同的最大无关组。</li><li>求列向量组的最大无关组时，一定要取<strong>原矩阵</strong>中主元列对应的列向量，不能取行最简形中的列（行变换会改变列向量的分量）。</li><li>初等行变换不改变列向量间的线性关系，但会改变行空间中的具体向量组合形式；要求行向量组的最大无关组，可以在行阶梯形中取非零行（行空间未变）。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>向量组的秩 = 最大无关组中向量个数 = 矩阵的秩（列秩 = 行秩）。</li><li>行最简形的主元列指示原列向量组的一个最大无关组。</li><li>其余向量用最大无关组表示的系数可由行最简形读出。</li></ul>",
          "questions": [
            {
              "id": "ch04-s3-kp1-01",
              "chapter": 4,
              "section": 3,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "关于向量组的最大线性无关组，下列说法正确的是（ ）。",
              "options": [
                "最大无关组是唯一的",
                "最大无关组可能不唯一，但所含向量个数唯一",
                "线性无关的向量组没有最大无关组",
                "含零向量的向量组秩为 1"
              ],
              "answer": [
                1
              ],
              "explanation": "最大无关组一般不唯一，但所含向量个数（秩）唯一；线性无关组自身是最大无关组。"
            },
            {
              "id": "ch04-s3-kp1-02",
              "chapter": 4,
              "section": 3,
              "kp": 1,
              "type": "fill",
              "difficulty": 1,
              "stem": "向量组 $a_1=(1,0,0)^T,a_2=(0,1,0)^T,a_3=(1,1,0)^T$ 的秩为 ____。",
              "answer": [
                "2"
              ],
              "explanation": "$a_1,a_2$ 线性无关，而 $a_3=a_1+a_2$，故最大无关组含 2 个向量，秩为 2。"
            },
            {
              "id": "ch04-s3-kp2-01",
              "chapter": 4,
              "section": 3,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "矩阵 $A$ 的秩与其列向量组的秩、行向量组的秩的关系是（ ）。",
              "options": [
                "三者相等",
                "等于列秩但不一定等于行秩",
                "等于行秩但不一定等于列秩",
                "列秩与行秩之和等于矩阵的秩"
              ],
              "answer": [
                0
              ],
              "explanation": "定理6：矩阵的秩等于它的列向量组的秩，也等于它的行向量组的秩。"
            },
            {
              "id": "ch04-s3-kp2-02",
              "chapter": 4,
              "section": 3,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "把矩阵的列向量组作初等行变换化为行最简形，主元位于第 $1,3$ 列，则原列向量组的一个最大无关组是第 ____ 个与第 ____ 个列向量。（填两个数字，用逗号分隔）",
              "answer": [
                "1,3",
                "1，3"
              ],
              "explanation": "初等行变换不改变列向量间的线性关系，行最简形的主元列对应原列向量组的一个最大无关组，故为第 1、3 列。"
            }
          ],
          "source": "content/ch04/s03.md"
        },
        {
          "id": "ch04-s4",
          "num": 4,
          "title": "线性方程组的解的结构",
          "pages": "p.96–104",
          "hours": 3,
          "kps": [
            {
              "idx": 1,
              "title": "齐次解与基础解系",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "非齐次解的结构",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">4.4 线性方程组的解的结构</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解齐次线性方程组解的性质与基础解系</li><li>掌握非齐次方程组通解 = 特解 + 齐次通解</li><li>会求基础解系并写出方程组的通解</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>齐次解与基础解系</h2>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵，齐次线性方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解集记作 <span class=\"math-inline\">\\(S\\)</span>。</p>\n<p><strong>性质</strong>：</p>\n<ol><li>若 <span class=\"math-inline\">\\(x=\\xi_1,x=\\xi_2\\)</span> 是 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解，则 <span class=\"math-inline\">\\(x=\\xi_1+\\xi_2\\)</span> 也是解；</li><li>若 <span class=\"math-inline\">\\(x=\\xi\\)</span> 是解，<span class=\"math-inline\">\\(k\\)</span> 为任意实数，则 <span class=\"math-inline\">\\(x=k\\xi\\)</span> 也是解。</li></ol>\n<p>即齐次方程组的解集对加法与数乘封闭；这样的集合下一节会叫作向量空间，这里先称它为<strong>解空间</strong> <span class=\"math-inline\">\\(S\\)</span>。</p>\n<p><strong>基础解系</strong>：齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的一组解 <span class=\"math-inline\">\\(\\xi_1,\\dots,\\xi_r\\)</span>，若它们线性无关，且 <span class=\"math-inline\">\\(Ax=0\\)</span> 的任一解都可由它们线性表示，则称它们为 <span class=\"math-inline\">\\(Ax=0\\)</span> 的一个基础解系。</p>\n<p><strong>定理7</strong>：设 <span class=\"math-inline\">\\(R(A)=r\\)</span>，则 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解集 <span class=\"math-inline\">\\(S\\)</span> 中线性无关的向量最多有 <span class=\"math-inline\">\\(n-r\\)</span> 个，即基础解系中恰有 <span class=\"math-inline\">\\(n-r\\)</span> 个向量。通解为</p>\n<div class=\"math-display\">$$\nx=c_1\\xi_1+c_2\\xi_2+\\cdots+c_{n-r}\\xi_{n-r},\\qquad c_i\\in\\mathbb R.\n$$</div>\n<h3 class=\"md-h3\">求基础解系的步骤</h3>\n<ol><li>对系数矩阵 <span class=\"math-inline\">\\(A\\)</span> 作初等行变换化为行最简形；</li><li>确定 <span class=\"math-inline\">\\(R(A)=r\\)</span>，主元列对应的未知量为基本变量，其余 <span class=\"math-inline\">\\(n-r\\)</span> 个为自由未知量；</li><li>将自由未知量分别取 <span class=\"math-inline\">\\((1,0,\\dots,0),(0,1,\\dots,0),\\dots\\)</span>（每次一个为 <span class=\"math-inline\">\\(1\\)</span>、其余为 <span class=\"math-inline\">\\(0\\)</span>），代入同解方程组求出基本变量；</li><li>得到 <span class=\"math-inline\">\\(n-r\\)</span> 个基础解向量，写出通解。</li></ol>\n<h3 class=\"md-h3\">例题</h3>\n<p>求齐次方程组 <span class=\"math-inline\">\\(\\begin{cases}x_1+x_2-x_3=0,\\\\ 2x_1+x_2+x_3=0\\end{cases}\\)</span> 的基础解系与通解。</p>\n<p>行最简形：</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}1&amp;1&amp;-1\\\\2&amp;1&amp;1\\end{pmatrix}\n\\to\\begin{pmatrix}1&amp;1&amp;-1\\\\0&amp;-1&amp;3\\end{pmatrix}\n\\to\\begin{pmatrix}1&amp;0&amp;2\\\\0&amp;1&amp;-3\\end{pmatrix}.\n$$</div>\n<p><span class=\"math-inline\">\\(R(A)=2\\)</span>，<span class=\"math-inline\">\\(n=3\\)</span>，基础解系含 <span class=\"math-inline\">\\(1\\)</span> 个向量。取自由未知量 <span class=\"math-inline\">\\(x_3=1\\)</span>，得 <span class=\"math-inline\">\\(x_1=-2,x_2=3\\)</span>，基础解系</p>\n<div class=\"math-display\">$$\n\\xi=\\begin{pmatrix}-2\\\\3\\\\1\\end{pmatrix},\\qquad \\text{通解 } x=c\\xi,\\ c\\in\\mathbb R.\n$$</div>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>非齐次解的结构</h2>\n<p>设非齐次方程组 <span class=\"math-inline\">\\(Ax=b\\)</span>。</p>\n<p><strong>性质</strong>：</p>\n<ol><li>若 <span class=\"math-inline\">\\(\\eta_1,\\eta_2\\)</span> 都是 <span class=\"math-inline\">\\(Ax=b\\)</span> 的解，则 <span class=\"math-inline\">\\(\\eta_1-\\eta_2\\)</span> 是对应齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解；</li><li>若 <span class=\"math-inline\">\\(\\eta\\)</span> 是 <span class=\"math-inline\">\\(Ax=b\\)</span> 的解，<span class=\"math-inline\">\\(\\xi\\)</span> 是 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解，则 <span class=\"math-inline\">\\(\\eta+\\xi\\)</span> 仍是 <span class=\"math-inline\">\\(Ax=b\\)</span> 的解。</li></ol>\n<p><strong>结构定理</strong>：若 <span class=\"math-inline\">\\(Ax=b\\)</span> 有解，则其通解为</p>\n<div class=\"math-display\">$$\nx=\\eta^*+c_1\\xi_1+\\cdots+c_{n-r}\\xi_{n-r},\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(\\eta^*\\)</span> 是 <span class=\"math-inline\">\\(Ax=b\\)</span> 的一个特解，<span class=\"math-inline\">\\(\\xi_1,\\dots,\\xi_{n-r}\\)</span> 是对应齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的基础解系，<span class=\"math-inline\">\\(c_i\\)</span> 为任意常数。</p>\n<p>也就是说：<strong>非齐次通解 = 一个特解 + 齐次通解</strong>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>解非齐次方程组 <span class=\"math-inline\">\\(\\begin{cases}x_1+x_2-x_3=1,\\\\ 2x_1+x_2+x_3=4.\\end{cases}\\)</span></p>\n<p>增广矩阵行最简形：</p>\n<div class=\"math-display\">$$\n\\left(\\begin{array}{ccc|c}1&amp;1&amp;-1&amp;1\\\\2&amp;1&amp;1&amp;4\\end{array}\\right)\n\\to\\left(\\begin{array}{ccc|c}1&amp;0&amp;2&amp;3\\\\0&amp;1&amp;-3&amp;-2\\end{array}\\right).\n$$</div>\n<p>取 <span class=\"math-inline\">\\(x_3=0\\)</span> 得特解 <span class=\"math-inline\">\\(\\eta^*=(3,-2,0)^T\\)</span>；齐次部分由上面例题知基础解系 <span class=\"math-inline\">\\(\\xi=(-2,3,1)^T\\)</span>。通解</p>\n<div class=\"math-display\">$$\nx=\\begin{pmatrix}3\\\\-2\\\\0\\end{pmatrix}+c\\begin{pmatrix}-2\\\\3\\\\1\\end{pmatrix},\\qquad c\\in\\mathbb R.\n$$</div>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>基础解系中的向量个数是 <span class=\"math-inline\">\\(n-R(A)\\)</span>，不是 <span class=\"math-inline\">\\(R(A)\\)</span>，也不是 <span class=\"math-inline\">\\(m-R(A)\\)</span>。</li><li>求特解可令所有自由未知量为 <span class=\"math-inline\">\\(0\\)</span>（或方便计算的数值），只需满足非齐次方程。</li><li>解集对加法、数乘封闭只对<strong>齐次</strong>方程组成立；非齐次解集对加法、数乘不封闭（除非 <span class=\"math-inline\">\\(b=0\\)</span>）。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>齐次：基础解系有 <span class=\"math-inline\">\\(n-R(A)\\)</span> 个向量，通解由它们线性表示。</li><li>非齐次：通解 <span class=\"math-inline\">\\(= \\eta^* +\\)</span> 齐次通解。</li><li>通解含 <span class=\"math-inline\">\\(n-R(A)\\)</span> 个任意常数；有解时才有通解。</li></ul>",
          "questions": [
            {
              "id": "ch04-s4-kp1-01",
              "chapter": 4,
              "section": 4,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A$ 为 $m\\times n$ 矩阵且 $R(A)=r$，则齐次方程组 $Ax=0$ 的一个基础解系含（ ）个向量。",
              "options": [
                "$r$",
                "$m-r$",
                "$n-r$",
                "$n$"
              ],
              "answer": [
                2
              ],
              "explanation": "定理7：设 $R(A)=r$，则 $Ax=0$ 的解集 $S$ 中线性无关的向量最多有 $n-r$ 个，即基础解系含 $n-r$ 个向量。"
            },
            {
              "id": "ch04-s4-kp1-02",
              "chapter": 4,
              "section": 4,
              "kp": 1,
              "type": "fill",
              "difficulty": 2,
              "stem": "齐次方程组 $\\begin{cases}x_1+x_2-x_3=0,\\\\ 2x_1+x_2+x_3=0\\end{cases}$ 的基础解系可取为 $\\xi=(-2,3,1)^T$，则其通解为 $x=c\\xi$；当 $c=2$ 时解向量的第三个分量为 ____。",
              "answer": [
                "2"
              ],
              "explanation": "通解 $x=c(-2,3,1)^T$，$c=2$ 时 $x=(-4,6,2)^T$，第三个分量为 $2$。"
            },
            {
              "id": "ch04-s4-kp2-01",
              "chapter": 4,
              "section": 4,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $\\eta_1,\\eta_2$ 是非齐次方程组 $Ax=b$ 的解，$\\xi$ 是对应齐次方程组 $Ax=0$ 的解，则下列结论正确的是（ ）。",
              "options": [
                "$\\eta_1-\\eta_2$ 是 $Ax=0$ 的解",
                "$\\eta_1+\\eta_2$ 是 $Ax=b$ 的解",
                "$\\xi+\\eta_1$ 是 $Ax=0$ 的解",
                "$\\eta_1-\\xi$ 是 $Ax=0$ 的解"
              ],
              "answer": [
                0
              ],
              "explanation": "$\\eta_1-\\eta_2$ 是齐次方程组的解，$\\eta_1+\\xi$ 仍是非齐次方程组的解；$\\eta_1+\\eta_2$ 一般不是 $Ax=b$ 的解（$A(\\eta_1+\\eta_2)=2b$）。"
            },
            {
              "id": "ch04-s4-kp2-02",
              "chapter": 4,
              "section": 4,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "非齐次方程组 $Ax=b$ 的通解结构为（ ）。",
              "options": [
                "齐次方程组的通解",
                "一个特解 + 对应齐次方程组的通解",
                "两个特解之和",
                "基础解系的线性组合"
              ],
              "answer": [
                1
              ],
              "explanation": "非齐次通解 = 一个特解 + 对应齐次方程组的通解。"
            },
            {
              "id": "ch04-s4-kp2-03",
              "chapter": 4,
              "section": 4,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "已知 $Ax=b$ 的一个特解为 $\\eta^*=(3,-2,0)^T$，对应齐次方程组的基础解系为 $\\xi=(-2,3,1)^T$，则通解中当 $c=1$ 时解的第一个分量为 ____。",
              "answer": [
                "1"
              ],
              "explanation": "通解 $x=(3,-2,0)^T+c(-2,3,1)^T$，$c=1$ 时 $x=(1,1,1)^T$，第一个分量为 $1$。"
            }
          ],
          "source": "content/ch04/s04.md"
        },
        {
          "id": "ch04-s5",
          "num": 5,
          "title": "向量空间",
          "pages": "p.104–109",
          "hours": 2,
          "kps": [
            {
              "idx": 1,
              "title": "向量空间与子空间",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "基、维数与坐标",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">4.5 向量空间</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解向量空间与子空间的定义及判定</li><li>理解基、维数与坐标</li><li>会求由向量组生成的向量空间以及齐次方程组解空间的基与维数</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>向量空间与子空间</h2>\n<p>设 <span class=\"math-inline\">\\(V\\)</span> 为 <span class=\"math-inline\">\\(n\\)</span> 维向量的非空集合，若 <span class=\"math-inline\">\\(V\\)</span> 对向量的加法与数乘两种运算封闭：</p>\n<ul><li>若 <span class=\"math-inline\">\\(a,b\\in V\\)</span>，则 <span class=\"math-inline\">\\(a+b\\in V\\)</span>；</li><li>若 <span class=\"math-inline\">\\(a\\in V\\)</span>，<span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span>，则 <span class=\"math-inline\">\\(\\lambda a\\in V\\)</span>；</li></ul>\n<p>则称 <span class=\"math-inline\">\\(V\\)</span> 为<strong>向量空间</strong>（实向量空间）。</p>\n<p>典型例子：</p>\n<ul><li><span class=\"math-inline\">\\(\\mathbb R^n\\)</span>（全体 <span class=\"math-inline\">\\(n\\)</span> 维向量）是向量空间；</li><li>齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解集 <span class=\"math-inline\">\\(S\\)</span> 是向量空间（解空间）；</li><li>由向量组 <span class=\"math-inline\">\\(a_1,\\dots,a_m\\)</span> 生成的集合</li></ul>\n<div class=\"math-display\">$$\n  L=\\{\\lambda_1a_1+\\cdots+\\lambda_ma_m\\mid \\lambda_i\\in\\mathbb R\\}\n  $$</div>\n<p>  是向量空间，称为由该向量组生成的向量空间；</p>\n<ul><li>非齐次方程组的解集（当 <span class=\"math-inline\">\\(b\\ne0\\)</span> 且非空时）不是向量空间；</li><li><span class=\"math-inline\">\\(\\{0\\}\\)</span> 是零空间。</li></ul>\n<p><strong>子空间</strong>：设 <span class=\"math-inline\">\\(V_1,V_2\\)</span> 是向量空间，若 <span class=\"math-inline\">\\(V_1\\subseteq V_2\\)</span>，则称 <span class=\"math-inline\">\\(V_1\\)</span> 是 <span class=\"math-inline\">\\(V_2\\)</span> 的<strong>子空间</strong>。非空子集 <span class=\"math-inline\">\\(L\\subseteq V\\)</span> 构成子空间的充要条件是 <span class=\"math-inline\">\\(L\\)</span> 对加法和数乘封闭（即任取 <span class=\"math-inline\">\\(a,b\\in L\\)</span>、<span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span>，有 <span class=\"math-inline\">\\(a+b\\in L\\)</span>，<span class=\"math-inline\">\\(\\lambda a\\in L\\)</span>）。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(V=\\{(x_1,x_2,x_3)^T\\mid x_1+x_2+x_3=0\\}\\)</span> 是否为 <span class=\"math-inline\">\\(\\mathbb R^3\\)</span> 的子空间。</p>\n<p>任取 <span class=\"math-inline\">\\(a,b\\in V\\)</span>，则 <span class=\"math-inline\">\\(a_1+a_2+a_3=0\\)</span>，<span class=\"math-inline\">\\(b_1+b_2+b_3=0\\)</span>，于是 <span class=\"math-inline\">\\((a+b)\\)</span> 的三个分量之和为 <span class=\"math-inline\">\\(0\\)</span>，<span class=\"math-inline\">\\(a+b\\in V\\)</span>；对任意 <span class=\"math-inline\">\\(\\lambda\\)</span>，<span class=\"math-inline\">\\(\\lambda a\\)</span> 的分量和也为 <span class=\"math-inline\">\\(0\\)</span>，<span class=\"math-inline\">\\(\\lambda a\\in V\\)</span>。故 <span class=\"math-inline\">\\(V\\)</span> 是子空间（实际上是齐次方程 <span class=\"math-inline\">\\(x_1+x_2+x_3=0\\)</span> 的解空间）。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>基、维数与坐标</h2>\n<p>设 <span class=\"math-inline\">\\(V\\)</span> 为向量空间。若 <span class=\"math-inline\">\\(V\\)</span> 中有 <span class=\"math-inline\">\\(r\\)</span> 个向量 <span class=\"math-inline\">\\(a_1,\\dots,a_r\\)</span> 满足：</p>\n<ol><li><span class=\"math-inline\">\\(a_1,\\dots,a_r\\)</span> 线性无关；</li><li><span class=\"math-inline\">\\(V\\)</span> 中任一向量都可由 <span class=\"math-inline\">\\(a_1,\\dots,a_r\\)</span> 线性表示；</li></ol>\n<p>则称 <span class=\"math-inline\">\\(a_1,\\dots,a_r\\)</span> 为 <span class=\"math-inline\">\\(V\\)</span> 的一个<strong>基</strong>，<span class=\"math-inline\">\\(r\\)</span> 称为 <span class=\"math-inline\">\\(V\\)</span> 的<strong>维数</strong>，记 <span class=\"math-inline\">\\(V\\)</span> 为 <span class=\"math-inline\">\\(r\\)</span> 维向量空间；若 <span class=\"math-inline\">\\(V\\)</span> 没有基，规定维数为 <span class=\"math-inline\">\\(0\\)</span>（零空间）。</p>\n<ul><li><span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 的维数为 <span class=\"math-inline\">\\(n\\)</span>，单位坐标向量组 <span class=\"math-inline\">\\(e_1,\\dots,e_n\\)</span> 是一个基；</li><li>由向量组 <span class=\"math-inline\">\\(a_1,\\dots,a_m\\)</span> 生成的向量空间的基就是该向量组的最大无关组，维数等于向量组的秩；</li><li>齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解空间维数为 <span class=\"math-inline\">\\(n-R(A)\\)</span>，基础解系就是它的基。</li></ul>\n<p><strong>坐标</strong>：在 <span class=\"math-inline\">\\(V\\)</span> 中取定一个基 <span class=\"math-inline\">\\(a_1,\\dots,a_r\\)</span>，则任一 <span class=\"math-inline\">\\(x\\in V\\)</span> 可唯一表示为</p>\n<div class=\"math-display\">$$\nx=\\lambda_1a_1+\\lambda_2a_2+\\cdots+\\lambda_ra_r,\n$$</div>\n<p>数组 <span class=\"math-inline\">\\((\\lambda_1,\\dots,\\lambda_r)\\)</span> 称为 <span class=\"math-inline\">\\(x\\)</span> 在该基下的<strong>坐标</strong>。在 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 中，向量在基 <span class=\"math-inline\">\\(a_1,\\dots,a_n\\)</span> 下的坐标，就是解方程 <span class=\"math-inline\">\\(A\\lambda=x\\)</span> 的解，其中 <span class=\"math-inline\">\\(A=(a_1,\\dots,a_n)\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>求向量 <span class=\"math-inline\">\\(x=(3,5)^T\\)</span> 在基 <span class=\"math-inline\">\\(a_1=(1,1)^T,a_2=(1,2)^T\\)</span> 下的坐标。</p>\n<p>设 <span class=\"math-inline\">\\(x=\\lambda_1a_1+\\lambda_2a_2\\)</span>，即</p>\n<div class=\"math-display\">$$\n\\begin{cases}\\lambda_1+\\lambda_2=3,\\\\ \\lambda_1+2\\lambda_2=5,\\end{cases}\n$$</div>\n<p>解得 <span class=\"math-inline\">\\(\\lambda_2=2\\)</span>，<span class=\"math-inline\">\\(\\lambda_1=1\\)</span>，坐标为 <span class=\"math-inline\">\\((1,2)\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>判断向量空间/子空间要检查非空且对加法和数乘都封闭；“数乘封闭”不能漏。</li><li>维数是基中向量的个数，不是向量的维数；<span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 中 <span class=\"math-inline\">\\(n+1\\)</span> 个向量必线性相关，不能构成基。</li><li>坐标是相对于选定的基而言的，换基后坐标会改变（第六章将进一步讨论）。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>向量空间：对加法、数乘封闭的非空集合；子空间判定同理。</li><li>基：线性无关且能线性表示空间中任意向量；维数 = 基中向量个数。</li><li>坐标：<span class=\"math-inline\">\\(x=\\sum\\lambda_i a_i\\)</span> 的唯一系数；解线性方程组 <span class=\"math-inline\">\\(A\\lambda=x\\)</span> 可求坐标。</li></ul>",
          "questions": [
            {
              "id": "ch04-s5-kp1-01",
              "chapter": 4,
              "section": 5,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $V$ 是 $n$ 维向量的非空集合，则 $V$ 构成向量空间的充要条件是（ ）。",
              "options": [
                "$V$ 中任意两个向量可以相加",
                "$V$ 对向量的加法及数乘两种运算封闭",
                "$V$ 含有零向量",
                "$V$ 中向量个数有限"
              ],
              "answer": [
                1
              ],
              "explanation": "向量空间要求对向量加法及数乘两种运算都封闭。"
            },
            {
              "id": "ch04-s5-kp1-02",
              "chapter": 4,
              "section": 5,
              "kp": 1,
              "type": "single",
              "difficulty": 2,
              "stem": "下列集合中，不是 $\\mathbb R^2$ 的子空间的是（ ）。",
              "options": [
                "$\\{(0,0)\\}$",
                "$\\{(x,0)\\mid x\\in\\mathbb R\\}$",
                "$\\{(x_1,x_2)\\mid x_1x_2=0\\}$",
                "$\\{(x,2x)\\mid x\\in\\mathbb R\\}$"
              ],
              "answer": [
                2
              ],
              "explanation": "集合 $\\{(x_1,x_2)\\mid x_1x_2=0\\}$ 是两条坐标轴的并，对加法不封闭：$(1,0)+(0,1)=(1,1)$ 不属于该集合；其余都是子空间（直线过原点或零空间、全空间）。"
            },
            {
              "id": "ch04-s5-kp2-01",
              "chapter": 4,
              "section": 5,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "向量空间 $\\mathbb R^3$ 的维数为（ ）。",
              "options": [
                "1",
                "2",
                "3",
                "无穷大"
              ],
              "answer": [
                2
              ],
              "explanation": "$\\mathbb R^n$ 的基 $e_1,\\dots,e_n$ 含 $n$ 个向量，故 $\\mathbb R^3$ 的维数为 $3$。"
            },
            {
              "id": "ch04-s5-kp2-02",
              "chapter": 4,
              "section": 5,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "向量 $x=(3,5)^T$ 在基 $a_1=(1,1)^T,a_2=(1,2)^T$ 下的坐标为 $(1,a)^T$，则 $a=$ ____。",
              "answer": [
                "2"
              ],
              "explanation": "解 $\\lambda_1a_1+\\lambda_2a_2=x$：$\\lambda_1+\\lambda_2=3$，$\\lambda_1+2\\lambda_2=5$，得 $\\lambda_2=2$，故 $a=2$。"
            },
            {
              "id": "ch04-s5-kp2-03",
              "chapter": 4,
              "section": 5,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "齐次方程组 $Ax=0$（$A$ 为 $m\\times n$ 矩阵，$R(A)=r$）的解空间维数为（ ）。",
              "options": [
                "$r$",
                "$n-r$",
                "$m-r$",
                "$n$"
              ],
              "answer": [
                1
              ],
              "explanation": "解空间的基是基础解系，含 $n-r$ 个向量，故解空间维数为 $n-r$。"
            }
          ],
          "source": "content/ch04/s05.md"
        }
      ]
    },
    {
      "id": "ch05",
      "num": 5,
      "title": "相似矩阵及二次型",
      "pages": "p.114–141",
      "hours": 17,
      "sections": [
        {
          "id": "ch05-s1",
          "num": 1,
          "title": "向量的内积、长度及正交性",
          "pages": "p.114–120",
          "hours": 2.5,
          "kps": [
            {
              "idx": 1,
              "title": "内积、长度与夹角",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "标准正交基与施密特正交化",
              "anchor": "kp-2"
            },
            {
              "idx": 3,
              "title": "正交矩阵与正交变换",
              "anchor": "kp-3"
            }
          ],
          "html": "<h1 class=\"md-h1\">5.1 向量的内积、长度及正交性</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解内积、长度、夹角与正交</li><li>掌握施密特正交化与标准正交基</li><li>理解正交矩阵与正交变换的保长性质</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>内积、长度与夹角</h2>\n<p>设 <span class=\"math-inline\">\\(x=(x_1,\\dots,x_n)^T\\)</span>，<span class=\"math-inline\">\\(y=(y_1,\\dots,y_n)^T\\)</span>，定义<strong>内积</strong></p>\n<div class=\"math-display\">$$\n[x,y]=x^Ty=x_1y_1+x_2y_2+\\cdots+x_ny_n.\n$$</div>\n<p>性质：<span class=\"math-inline\">\\([x,y]=[y,x]\\)</span>，<span class=\"math-inline\">\\([\\lambda x,y]=\\lambda[x,y]\\)</span>，<span class=\"math-inline\">\\([x+y,z]=[x,z]+[y,z]\\)</span>，<span class=\"math-inline\">\\([x,x]\\ge0\\)</span> 且 <span class=\"math-inline\">\\([x,x]=0\\iff x=0\\)</span>。</p>\n<p>定义向量的<strong>长度</strong>（范数）</p>\n<div class=\"math-display\">$$\n\\|x\\|=\\sqrt{[x,x]}=\\sqrt{x_1^2+\\cdots+x_n^2}.\n$$</div>\n<p>若 <span class=\"math-inline\">\\(\\|x\\|=1\\)</span> 称为单位向量；<span class=\"math-inline\">\\(x\\ne0\\)</span> 时 <span class=\"math-inline\">\\(\\frac{x}{\\|x\\|}\\)</span> 是单位向量，这个过程叫单位化。</p>\n<p><strong>施瓦茨不等式</strong>：<span class=\"math-inline\">\\([x,y]^2\\le[x,x][y,y]\\)</span>。由此定义非零向量的夹角</p>\n<div class=\"math-display\">$$\n\\cos\\theta=\\frac{[x,y]}{\\|x\\|\\,\\|y\\|}.\n$$</div>\n<p>当 <span class=\"math-inline\">\\([x,y]=0\\)</span> 时称 <span class=\"math-inline\">\\(x\\)</span> 与 <span class=\"math-inline\">\\(y\\)</span> <strong>正交</strong>。零向量与任何向量正交。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>求 <span class=\"math-inline\">\\(x=(1,2,-2)^T\\)</span> 的长度及它单位化后的向量。</p>\n<p><span class=\"math-inline\">\\(\\|x\\|=\\sqrt{1+4+4}=3\\)</span>，单位化得 <span class=\"math-inline\">\\(\\frac13(1,2,-2)^T\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>标准正交基与施密特正交化</h2>\n<h3 class=\"md-h3\">正交向量组</h3>\n<p>一组两两正交的非零向量称为正交向量组。<strong>定理1</strong>：正交向量组一定线性无关。</p>\n<h3 class=\"md-h3\">标准正交基</h3>\n<p>向量空间 <span class=\"math-inline\">\\(V\\)</span> 的一个基若由两两正交的单位向量组成，称为<strong>标准正交基</strong>。若 <span class=\"math-inline\">\\(e_1,\\dots,e_r\\)</span> 是标准正交基，则任意 <span class=\"math-inline\">\\(a\\in V\\)</span> 的坐标可简单地由内积求出：</p>\n<div class=\"math-display\">$$\na=\\sum_{i=1}^r\\lambda_i e_i,\\qquad \\lambda_i=[a,e_i].\n$$</div>\n<h3 class=\"md-h3\">施密特（Schmidt）正交化</h3>\n<p>把线性无关向量组 <span class=\"math-inline\">\\(a_1,\\dots,a_r\\)</span> 化为标准正交基的步骤：</p>\n<ol><li>正交化：</li></ol>\n<div class=\"math-display\">$$\n   b_1=a_1,\\qquad b_k=a_k-\\sum_{i=1}^{k-1}\\frac{[a_k,b_i]}{[b_i,b_i]}b_i\\quad(k=2,\\dots,r);\n   $$</div>\n<ol><li>单位化：<span class=\"math-inline\">\\(e_k=\\frac{b_k}{\\|b_k\\|}\\)</span>。</li></ol>\n<p>几何意义：<span class=\"math-inline\">\\(b_k\\)</span> 是 <span class=\"math-inline\">\\(a_k\\)</span> 减去它在前面已正交向量上的投影。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>把 <span class=\"math-inline\">\\(a_1=(1,1,0)^T,a_2=(1,0,1)^T\\)</span> 标准正交化。</p>\n<p><span class=\"math-inline\">\\(b_1=a_1=(1,1,0)^T\\)</span>； <span class=\"math-inline\">\\(b_2=a_2-\\frac{[a_2,b_1]}{[b_1,b_1]}b_1=(1,0,1)^T-\\frac12(1,1,0)^T=(\\frac12,-\\frac12,1)^T\\)</span>。 单位化：<span class=\"math-inline\">\\(e_1=\\frac{1}{\\sqrt2}(1,1,0)^T\\)</span>，<span class=\"math-inline\">\\(e_2=\\frac{1}{\\sqrt6}(1,-1,2)^T\\)</span>。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>正交矩阵与正交变换</h2>\n<p>若 <span class=\"math-inline\">\\(n\\)</span> 阶矩阵 <span class=\"math-inline\">\\(A\\)</span> 满足</p>\n<div class=\"math-display\">$$\nA^TA=E\\quad(\\text{即 }A^{-1}=A^T),\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(A\\)</span> 为<strong>正交矩阵</strong>。等价条件：<span class=\"math-inline\">\\(A\\)</span> 的列（行）向量组是 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 的标准正交基。</p>\n<p>性质：</p>\n<ul><li>若 <span class=\"math-inline\">\\(A\\)</span> 为正交矩阵，则 <span class=\"math-inline\">\\(A^{-1}=A^T\\)</span> 也是正交矩阵，且 <span class=\"math-inline\">\\(|A|=\\pm1\\)</span>；</li><li>两个正交矩阵的乘积仍是正交矩阵；</li><li>若 <span class=\"math-inline\">\\(P\\)</span> 为正交矩阵，线性变换 <span class=\"math-inline\">\\(y=Px\\)</span> 称为<strong>正交变换</strong>，它保持内积、长度与夹角不变：</li></ul>\n<div class=\"math-display\">$$\n  \\|y\\|=\\|Px\\|=\\|x\\|.\n  $$</div>\n<h3 class=\"md-h3\">例题</h3>\n<p>验证 <span class=\"math-inline\">\\(P=\\frac{1}{\\sqrt2}\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix}\\)</span> 是正交矩阵。</p>\n<p>其两列为单位向量且互相正交：<span class=\"math-inline\">\\((\\frac{1}{\\sqrt2})^2(1\\cdot1+1\\cdot(-1))=0\\)</span>，故 <span class=\"math-inline\">\\(P^TP=E\\)</span>，<span class=\"math-inline\">\\(P\\)</span> 是正交矩阵。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>施密特正交化公式分子是 <span class=\"math-inline\">\\([a_k,b_i]\\)</span>，分母是 <span class=\"math-inline\">\\([b_i,b_i]\\)</span>，注意不要用未正交化的 <span class=\"math-inline\">\\(a_i\\)</span>。</li><li>正交矩阵的行列式是 <span class=\"math-inline\">\\(\\pm1\\)</span>，但行列式为 <span class=\"math-inline\">\\(\\pm1\\)</span> 的矩阵不一定是正交矩阵。</li><li>正交变换保持长度，但一般的可逆线性变换不保持长度。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>内积 <span class=\"math-inline\">\\([x,y]=x^Ty\\)</span>；长度 <span class=\"math-inline\">\\(\\|x\\|=\\sqrt{[x,x]}\\)</span>；正交 <span class=\"math-inline\">\\([x,y]=0\\)</span>。</li><li>正交向量组线性无关；施密特正交化 + 单位化得到标准正交基。</li><li>正交矩阵：<span class=\"math-inline\">\\(A^TA=E\\)</span>；正交变换保持内积与长度。</li></ul>",
          "questions": [
            {
              "id": "ch05-s1-kp1-01",
              "chapter": 5,
              "section": 1,
              "kp": 1,
              "type": "fill",
              "difficulty": 1,
              "stem": "向量 $x=(1,2,-2)^T$ 的长度 $\\|x\\|=$ ____。",
              "answer": [
                "3"
              ],
              "explanation": "$\\|x\\|=\\sqrt{1^2+2^2+(-2)^2}=\\sqrt9=3$。"
            },
            {
              "id": "ch05-s1-kp1-02",
              "chapter": 5,
              "section": 1,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "向量 $x=(1,0,1)^T$ 与 $y=(1,1,0)^T$ 的内积为（ ）。",
              "options": [
                "0",
                "1",
                "2",
                "$-1$"
              ],
              "answer": [
                1
              ],
              "explanation": "$[x,y]=1\\times1+0\\times1+1\\times0=1$；内积不为 $0$，因此不正交。"
            },
            {
              "id": "ch05-s1-kp2-01",
              "chapter": 5,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "施密特正交化中，由 $a_1,a_2$ 得到 $b_1,b_2$ 的公式为 $b_1=a_1$，$b_2=$（ ）。",
              "options": [
                "$a_2-\\frac{[a_2,b_1]}{[b_1,b_2]}b_1$",
                "$a_2-\\frac{[a_2,b_1]}{[b_1,b_1]}b_1$",
                "$a_2+\\frac{[a_2,b_1]}{[b_1,b_1]}b_1$",
                "$a_2-\\frac{[a_1,a_2]}{[a_2,a_2]}a_1$"
              ],
              "answer": [
                1
              ],
              "explanation": "把 $a_2$ 在 $b_1$ 上的投影分量减去：$b_2=a_2-\\frac{[a_2,b_1]}{[b_1,b_1]}b_1$，这样 $b_2\\perp b_1$。"
            },
            {
              "id": "ch05-s1-kp2-02",
              "chapter": 5,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "关于正交向量组，下列说法正确的是（ ）。",
              "options": [
                "任意线性无关的向量组都两两正交",
                "两两正交的非零向量组一定线性无关",
                "正交向量组中可以含有零向量",
                "两两正交的向量组一定线性相关"
              ],
              "answer": [
                1
              ],
              "explanation": "两两正交的非零向量组一定线性无关；但一组线性无关的向量未必两两正交（需要施密特正交化）。"
            },
            {
              "id": "ch05-s1-kp3-01",
              "chapter": 5,
              "section": 1,
              "kp": 3,
              "type": "single",
              "difficulty": 1,
              "stem": "若 $P$ 为正交矩阵，则 $P$ 满足（ ）。",
              "options": [
                "$P^TP=O$",
                "$P^TP=E$",
                "$P^T=-P$",
                "$P^2=E$"
              ],
              "answer": [
                1
              ],
              "explanation": "正交矩阵的定义：$P^TP=E$，等价于 $P^{-1}=P^T$。"
            },
            {
              "id": "ch05-s1-kp3-02",
              "chapter": 5,
              "section": 1,
              "kp": 3,
              "type": "single",
              "difficulty": 1,
              "stem": "正交变换 $y=Px$ 保持向量 $x$ 的（ ）不变。",
              "options": [
                "长度",
                "方向",
                "各个分量",
                "第一个分量"
              ],
              "answer": [
                0
              ],
              "explanation": "正交变换保持内积：$[Px,Px]=x^TP^TPx=x^Tx$，从而保持长度与夹角不变。"
            }
          ],
          "source": "content/ch05/s01.md"
        },
        {
          "id": "ch05-s2",
          "num": 2,
          "title": "方阵的特征值与特征向量",
          "pages": "p.120–124",
          "hours": 2,
          "kps": [
            {
              "idx": 1,
              "title": "定义与特征方程",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "特征值的性质",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">5.2 方阵的特征值与特征向量</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解特征值与特征向量的定义及特征方程</li><li>会求方阵的特征值与特征向量</li><li>掌握特征值的迹、行列式等基本性质</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>定义与特征方程</h2>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(n\\)</span> 阶方阵。若存在数 <span class=\"math-inline\">\\(\\lambda\\)</span> 和非零向量 <span class=\"math-inline\">\\(x\\)</span>，使</p>\n<div class=\"math-display\">$$\nAx=\\lambda x,\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(\\lambda\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的一个<strong>特征值</strong>，<span class=\"math-inline\">\\(x\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的属于特征值 <span class=\"math-inline\">\\(\\lambda\\)</span> 的<strong>特征向量</strong>。</p>\n<p>由 <span class=\"math-inline\">\\(Ax=\\lambda x\\iff(A-\\lambda E)x=0\\)</span>，特征向量必须是非零解，因此</p>\n<div class=\"math-display\">$$\n|A-\\lambda E|=0.\n$$</div>\n<p>这是关于 <span class=\"math-inline\">\\(\\lambda\\)</span> 的 <span class=\"math-inline\">\\(n\\)</span> 次方程，称为 <span class=\"math-inline\">\\(A\\)</span> 的<strong>特征方程</strong>，<span class=\"math-inline\">\\(|A-\\lambda E|\\)</span> 称为特征多项式。特征方程的根就是特征值（在复数范围内计重数共有 <span class=\"math-inline\">\\(n\\)</span> 个）。</p>\n<p>求特征向量：对每个特征值 <span class=\"math-inline\">\\(\\lambda\\)</span>，解齐次方程组 <span class=\"math-inline\">\\((A-\\lambda E)x=0\\)</span>，其基础解系就是属于 <span class=\"math-inline\">\\(\\lambda\\)</span> 的线性无关特征向量；属于 <span class=\"math-inline\">\\(\\lambda\\)</span> 的特征向量全体（加零向量）构成特征子空间，维数为 <span class=\"math-inline\">\\(n-R(A-\\lambda E)\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>求 <span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}\\)</span> 的特征值与特征向量。</p>\n<div class=\"math-display\">$$\n|A-\\lambda E|=\\begin{vmatrix}2-\\lambda&amp;1\\\\1&amp;2-\\lambda\\end{vmatrix}=(2-\\lambda)^2-1=(\\lambda-1)(\\lambda-3),\n$$</div>\n<p>特征值 <span class=\"math-inline\">\\(\\lambda_1=3,\\lambda_2=1\\)</span>。</p>\n<p>当 <span class=\"math-inline\">\\(\\lambda=3\\)</span> 时，<span class=\"math-inline\">\\((A-3E)x=0\\)</span> 得 <span class=\"math-inline\">\\(-x_1+x_2=0\\)</span>，基础解系 <span class=\"math-inline\">\\((1,1)^T\\)</span>； 当 <span class=\"math-inline\">\\(\\lambda=1\\)</span> 时，<span class=\"math-inline\">\\((A-E)x=0\\)</span> 得 <span class=\"math-inline\">\\(x_1+x_2=0\\)</span>，基础解系 <span class=\"math-inline\">\\((1,-1)^T\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>特征值的性质</h2>\n<p>设 <span class=\"math-inline\">\\(A=(a_{ij})\\)</span> 为 <span class=\"math-inline\">\\(n\\)</span> 阶方阵，其特征值为 <span class=\"math-inline\">\\(\\lambda_1,\\dots,\\lambda_n\\)</span>（含重数），则</p>\n<ul><li><strong>迹</strong>：<span class=\"math-inline\">\\(\\lambda_1+\\cdots+\\lambda_n=a_{11}+a_{22}+\\cdots+a_{nn}=\\operatorname{tr}(A)\\)</span>；</li><li><strong>行列式</strong>：<span class=\"math-inline\">\\(\\lambda_1\\lambda_2\\cdots\\lambda_n=|A|\\)</span>。</li></ul>\n<p><strong>定理</strong>：属于不同特征值的特征向量线性无关；进一步，若 <span class=\"math-inline\">\\(\\lambda_1,\\dots,\\lambda_m\\)</span> 互不相同，对应的特征向量 <span class=\"math-inline\">\\(p_1,\\dots,p_m\\)</span> 线性无关。</p>\n<p>常用推论：</p>\n<ul><li><span class=\"math-inline\">\\(A\\)</span> 可逆 <span class=\"math-inline\">\\(\\iff\\)</span> 所有特征值都不为 <span class=\"math-inline\">\\(0\\)</span>；</li><li>若 <span class=\"math-inline\">\\(\\lambda\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的特征值（<span class=\"math-inline\">\\(x\\)</span> 为对应特征向量），则 <span class=\"math-inline\">\\(\\lambda^k\\)</span> 是 <span class=\"math-inline\">\\(A^k\\)</span> 的特征值，<span class=\"math-inline\">\\(\\lambda^{-1}\\)</span> 是 <span class=\"math-inline\">\\(A^{-1}\\)</span> 的特征值（<span class=\"math-inline\">\\(A\\)</span> 可逆时），<span class=\"math-inline\">\\(k\\lambda\\)</span> 是 <span class=\"math-inline\">\\(kA\\)</span> 的特征值；</li><li><span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(A^T\\)</span> 有相同的特征值。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(3\\)</span> 阶矩阵 <span class=\"math-inline\">\\(A\\)</span> 的特征值为 <span class=\"math-inline\">\\(1,2,-3\\)</span>，求 <span class=\"math-inline\">\\(|A|\\)</span> 与 <span class=\"math-inline\">\\(\\operatorname{tr}(A)\\)</span>，并判断 <span class=\"math-inline\">\\(A\\)</span> 是否可逆。</p>\n<p><span class=\"math-inline\">\\(|A|=1\\times2\\times(-3)=-6\\)</span>，<span class=\"math-inline\">\\(\\operatorname{tr}(A)=1+2-3=0\\)</span>。三个特征值 <span class=\"math-inline\">\\(1,2,-3\\)</span> 都不为 <span class=\"math-inline\">\\(0\\)</span>，所以 <span class=\"math-inline\">\\(|A|\\ne0\\)</span>，<span class=\"math-inline\">\\(A\\)</span> 可逆。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>特征向量必须是非零向量；解 <span class=\"math-inline\">\\((A-\\lambda E)x=0\\)</span> 时不要漏掉基础解系的全部向量。</li><li><span class=\"math-inline\">\\(|A-\\lambda E|\\)</span> 与 <span class=\"math-inline\">\\(|\\lambda E-A|\\)</span> 相差 <span class=\"math-inline\">\\((-1)^n\\)</span>，根相同，但展开时注意符号。</li><li>特征值之和是迹、之积是行列式，可用于验算，但只适用于全部 <span class=\"math-inline\">\\(n\\)</span> 个特征值（计重数）。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>特征方程 <span class=\"math-inline\">\\(|A-\\lambda E|=0\\)</span>；对每个 <span class=\"math-inline\">\\(\\lambda\\)</span> 解 <span class=\"math-inline\">\\((A-\\lambda E)x=0\\)</span> 得特征向量。</li><li><span class=\"math-inline\">\\(\\sum\\lambda_i=\\operatorname{tr}(A)\\)</span>，<span class=\"math-inline\">\\(\\prod\\lambda_i=|A|\\)</span>。</li><li>不同特征值的特征向量线性无关。</li></ul>",
          "questions": [
            {
              "id": "ch05-s2-kp1-01",
              "chapter": 5,
              "section": 2,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "$n$ 阶方阵 $A$ 的特征值是方程（ ）的根。",
              "options": [
                "$|A|=0$",
                "$|A-\\lambda E|=0$",
                "$|A-\\lambda E|=1$",
                "$Ax=\\lambda E$"
              ],
              "answer": [
                1
              ],
              "explanation": "由 $Ax=\\lambda x$ 得 $(A-\\lambda E)x=0$ 有非零解，故 $|A-\\lambda E|=0$。"
            },
            {
              "id": "ch05-s2-kp1-02",
              "chapter": 5,
              "section": 2,
              "kp": 1,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$，则 $A$ 的特征值分别为 ____ 和 ____。（从小到大填写，用逗号分隔）",
              "answer": [
                "1,3",
                "1，3"
              ],
              "explanation": "$|A-\\lambda E|=(2-\\lambda)^2-1=(\\lambda-1)(\\lambda-3)=0$，得 $\\lambda=1,3$。"
            },
            {
              "id": "ch05-s2-kp2-01",
              "chapter": 5,
              "section": 2,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $3$ 阶矩阵 $A$ 的特征值为 $1,2,-3$，则 $|A|=$ ____。",
              "answer": [
                "-6"
              ],
              "explanation": "特征值之积等于行列式：$|A|=1\\times2\\times(-3)=-6$。"
            },
            {
              "id": "ch05-s2-kp2-02",
              "chapter": 5,
              "section": 2,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "若 $\\lambda$ 是可逆矩阵 $A$ 的特征值，则 $A^{-1}$ 的属于同一特征向量的特征值为（ ）。",
              "options": [
                "$\\lambda$",
                "$\\lambda^{-1}$",
                "$-\\lambda$",
                "$\\lambda^2$"
              ],
              "answer": [
                1
              ],
              "explanation": "由 $Ax=\\lambda x$ 两边左乘 $A^{-1}$ 得 $x=\\lambda A^{-1}x$，故 $A^{-1}x=\\lambda^{-1}x$。"
            },
            {
              "id": "ch05-s2-kp2-03",
              "chapter": 5,
              "section": 2,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $\\lambda_1\\ne\\lambda_2$ 是方阵 $A$ 的两个不同特征值，$p_1,p_2$ 是对应的特征向量，则（ ）。",
              "options": [
                "$p_1,p_2$ 线性无关",
                "$p_1,p_2$ 线性相关",
                "$p_1=p_2$",
                "$p_1,p_2$ 一定正交"
              ],
              "answer": [
                0
              ],
              "explanation": "定理：属于不同特征值的特征向量线性无关，故 $p_1,p_2$ 线性无关。"
            }
          ],
          "source": "content/ch05/s02.md"
        },
        {
          "id": "ch05-s3",
          "num": 3,
          "title": "相似矩阵",
          "pages": "p.124–127",
          "hours": 2,
          "kps": [
            {
              "idx": 1,
              "title": "相似与相似不变量",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "对角化条件",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">5.3 相似矩阵</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解相似矩阵的定义与相似不变量</li><li>掌握方阵可对角化的充要条件</li><li>会求可逆矩阵 <span class=\"math-inline\">\\(P\\)</span> 使 <span class=\"math-inline\">\\(P^{-1}AP\\)</span> 为对角矩阵</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>相似与相似不变量</h2>\n<p>设 <span class=\"math-inline\">\\(A,B\\)</span> 为 <span class=\"math-inline\">\\(n\\)</span> 阶矩阵，若存在可逆矩阵 <span class=\"math-inline\">\\(P\\)</span>，使</p>\n<div class=\"math-display\">$$\nP^{-1}AP=B,\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(B\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的<strong>相似矩阵</strong>，或称 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> 相似，记作 <span class=\"math-inline\">\\(A\\sim B\\)</span>。<span class=\"math-inline\">\\(P^{-1}AP\\)</span> 的变换称为相似变换。</p>\n<p>相似关系满足反身性、对称性、传递性。相似矩阵具有许多共同性质（相似不变量）：</p>\n<ul><li>特征多项式相同，从而特征值相同（计重数）；</li><li>行列式相同：<span class=\"math-inline\">\\(|A|=|B|\\)</span>；</li><li>迹相同：<span class=\"math-inline\">\\(\\operatorname{tr}(A)=\\operatorname{tr}(B)\\)</span>；</li><li>秩相同：<span class=\"math-inline\">\\(R(A)=R(B)\\)</span>；</li><li>还可推出 <span class=\"math-inline\">\\(A^k\\sim B^k\\)</span>、<span class=\"math-inline\">\\(A^{-1}\\sim B^{-1}\\)</span>（可逆时）等。</li></ul>\n<p>注意：特征多项式相同不一定相似；相似比“特征值相同”更强。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A\\sim B\\)</span>，<span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}\\)</span>，求 <span class=\"math-inline\">\\(B\\)</span> 的特征值与行列式。</p>\n<p>相似保持特征值，<span class=\"math-inline\">\\(A\\)</span> 的特征值为 <span class=\"math-inline\">\\(3,1\\)</span>（见 §5.2 例题），所以 <span class=\"math-inline\">\\(B\\)</span> 的特征值也是 <span class=\"math-inline\">\\(3,1\\)</span>，<span class=\"math-inline\">\\(|B|=|A|=3\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>对角化条件</h2>\n<p>若 <span class=\"math-inline\">\\(A\\)</span> 相似于对角矩阵 <span class=\"math-inline\">\\(\\Lambda=\\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n)\\)</span>，则称 <span class=\"math-inline\">\\(A\\)</span> <strong>可对角化</strong>。</p>\n<p><strong>定理</strong>：<span class=\"math-inline\">\\(n\\)</span> 阶矩阵 <span class=\"math-inline\">\\(A\\)</span> 可对角化的充分必要条件是 <span class=\"math-inline\">\\(A\\)</span> 有 <span class=\"math-inline\">\\(n\\)</span> 个线性无关的特征向量。</p>\n<p>具体地，若 <span class=\"math-inline\">\\(P^{-1}AP=\\Lambda\\)</span>，则 <span class=\"math-inline\">\\(P\\)</span> 的列向量恰是 <span class=\"math-inline\">\\(A\\)</span> 的特征向量，<span class=\"math-inline\">\\(\\Lambda\\)</span> 的对角元是对应的特征值：</p>\n<div class=\"math-display\">$$\nAP=P\\Lambda.\n$$</div>\n<p><strong>推论</strong>：若 <span class=\"math-inline\">\\(n\\)</span> 阶矩阵 <span class=\"math-inline\">\\(A\\)</span> 的 <span class=\"math-inline\">\\(n\\)</span> 个特征值互不相等，则 <span class=\"math-inline\">\\(A\\)</span> 与对角矩阵相似（一定可对角化）。</p>\n<p>当 <span class=\"math-inline\">\\(A\\)</span> 可对角化且 <span class=\"math-inline\">\\(A=P\\Lambda P^{-1}\\)</span> 时，便于计算矩阵的幂：</p>\n<div class=\"math-display\">$$\nA^k=P\\Lambda^kP^{-1}.\n$$</div>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}\\)</span> 是否可对角化，并求 <span class=\"math-inline\">\\(P\\)</span>。</p>\n<p>由 §5.2 例题，<span class=\"math-inline\">\\(A\\)</span> 有两个不同特征值 <span class=\"math-inline\">\\(3,1\\)</span>，对应特征向量 <span class=\"math-inline\">\\((1,1)^T,(1,-1)^T\\)</span>，线性无关。取</p>\n<div class=\"math-display\">$$\nP=\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix},\\qquad\nP^{-1}AP=\\begin{pmatrix}3&amp;0\\\\0&amp;1\\end{pmatrix}.\n$$</div>\n<h3 class=\"md-h3\">何时不可对角化</h3>\n<p>若存在特征值 <span class=\"math-inline\">\\(\\lambda\\)</span>，其几何重数 <span class=\"math-inline\">\\(n-R(A-\\lambda E)\\)</span> 小于代数重数（特征方程中 <span class=\"math-inline\">\\(\\lambda\\)</span> 的重数），则 <span class=\"math-inline\">\\(A\\)</span> 不可对角化。例如 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;1\\\\0&amp;1\\end{pmatrix}\\)</span> 只有特征值 <span class=\"math-inline\">\\(1\\)</span>，但 <span class=\"math-inline\">\\(R(A-E)=1\\)</span>，线性无关特征向量只有 <span class=\"math-inline\">\\(1\\)</span> 个 <span class=\"math-inline\">\\(&lt;2\\)</span>，不可对角化。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li><span class=\"math-inline\">\\(P\\)</span> 的列是 <span class=\"math-inline\">\\(A\\)</span> 的特征向量，对应 <span class=\"math-inline\">\\(\\Lambda\\)</span> 中特征值的顺序；<span class=\"math-inline\">\\(P\\)</span> 必须可逆。</li><li>有 <span class=\"math-inline\">\\(n\\)</span> 个特征值（计重数）并不意味着可对角化；若特征值互不相同则一定可对角化。</li><li>相似不变量可用来证明矩阵不相似（例如迹或行列式不同），但相同不变量不足以保证相似。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>相似：<span class=\"math-inline\">\\(B=P^{-1}AP\\)</span>；特征多项式、特征值、行列式、迹、秩都是相似不变量。</li><li>可对角化 <span class=\"math-inline\">\\(\\iff\\)</span> 有 <span class=\"math-inline\">\\(n\\)</span> 个线性无关特征向量；<span class=\"math-inline\">\\(n\\)</span> 个互异特征值 <span class=\"math-inline\">\\(\\Rightarrow\\)</span> 可对角化。</li><li><span class=\"math-inline\">\\(A=P\\Lambda P^{-1}\\Rightarrow A^k=P\\Lambda^kP^{-1}\\)</span>。</li></ul>",
          "questions": [
            {
              "id": "ch05-s3-kp1-01",
              "chapter": 5,
              "section": 3,
              "kp": 1,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $A\\sim B$，则下列各项中不一定相同的是（ ）。",
              "options": [
                "特征值",
                "行列式",
                "迹",
                "特征向量"
              ],
              "answer": [
                3
              ],
              "explanation": "相似矩阵有相同的特征值、行列式、迹、秩；但对应的特征向量一般不同（$B=P^{-1}AP$ 的特征向量与 $A$ 的特征向量相差 $P^{-1}$）。"
            },
            {
              "id": "ch05-s3-kp1-02",
              "chapter": 5,
              "section": 3,
              "kp": 1,
              "type": "fill",
              "difficulty": 1,
              "stem": "已知 $A\\sim B$，且 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，则 $\\operatorname{tr}(B)=$ ____。",
              "answer": [
                "5"
              ],
              "explanation": "相似保持迹：$\\operatorname{tr}(B)=\\operatorname{tr}(A)=1+4=5$。"
            },
            {
              "id": "ch05-s3-kp2-01",
              "chapter": 5,
              "section": 3,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "$n$ 阶矩阵 $A$ 可对角化的充分必要条件是（ ）。",
              "options": [
                "$A$ 有 $n$ 个特征值（计重数）",
                "$A$ 有 $n$ 个线性无关的特征向量",
                "$|A|\\ne0$",
                "$A$ 为对称矩阵"
              ],
              "answer": [
                1
              ],
              "explanation": "定理：$A$ 与对角矩阵相似 $\\iff A$ 有 $n$ 个线性无关的特征向量。"
            },
            {
              "id": "ch05-s3-kp2-02",
              "chapter": 5,
              "section": 3,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "若 $3$ 阶矩阵 $A$ 的特征值为 $1,2,3$，则（ ）。",
              "options": [
                "$A$ 一定可与对角矩阵相似",
                "$A$ 一定不可对角化",
                "$A$ 一定是正交矩阵",
                "$A$ 一定是单位矩阵"
              ],
              "answer": [
                0
              ],
              "explanation": "特征值互不相同，由推论知 $A$ 一定可与对角矩阵相似。"
            },
            {
              "id": "ch05-s3-kp2-03",
              "chapter": 5,
              "section": 3,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "矩阵 $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ 是否可对角化？",
              "options": [
                "可以，有 2 个线性无关特征向量",
                "不可以，只有 1 个线性无关特征向量",
                "可以，因为它可逆",
                "无法判断"
              ],
              "answer": [
                1
              ],
              "explanation": "$A$ 只有一个特征值 $\\lambda=1$（二重），但 $R(A-E)=R\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}=1$，线性无关特征向量只有 $2-1=1$ 个，少于 $2$，故不可对角化。"
            },
            {
              "id": "ch05-s3-kp2-04",
              "chapter": 5,
              "section": 3,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $A=P\\operatorname{diag}(2,3)P^{-1}$，则 $A^2$ 的特征值为 $4$ 和 ____。",
              "answer": [
                "9"
              ],
              "explanation": "$A=P\\Lambda P^{-1}\\Rightarrow A^2=P\\Lambda^2P^{-1}$，$\\Lambda^2=\\operatorname{diag}(4,9)$，故另一特征值为 $9$。"
            }
          ],
          "source": "content/ch05/s03.md"
        },
        {
          "id": "ch05-s4",
          "num": 4,
          "title": "对称矩阵的对角化",
          "pages": "p.127–130",
          "hours": 2,
          "kps": [
            {
              "idx": 1,
              "title": "实对称矩阵特征值的性质",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "正交对角化",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">5.4 对称矩阵的对角化</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>掌握实对称矩阵特征值、特征向量的性质</li><li>会用正交变换把实对称矩阵化为对角矩阵</li><li>会处理重特征值情形下的正交化</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>实对称矩阵特征值的性质</h2>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 为实对称矩阵（<span class=\"math-inline\">\\(A^T=A\\)</span>），则：</p>\n<ol><li><span class=\"math-inline\">\\(A\\)</span> 的特征值都是实数；</li><li>属于不同特征值的特征向量相互正交；</li><li>对任一 <span class=\"math-inline\">\\(k\\)</span> 重特征值 <span class=\"math-inline\">\\(\\lambda\\)</span>，特征子空间的维数 <span class=\"math-inline\">\\(n-R(A-\\lambda E)=k\\)</span>，即恰有 <span class=\"math-inline\">\\(k\\)</span> 个线性无关的特征向量；</li><li>因此实对称矩阵一定可以对角化（有 <span class=\"math-inline\">\\(n\\)</span> 个线性无关的特征向量）。</li></ol>\n<p>性质2的证明思路：设 <span class=\"math-inline\">\\(Ax_1=\\lambda_1x_1\\)</span>，<span class=\"math-inline\">\\(Ax_2=\\lambda_2x_2\\)</span>，<span class=\"math-inline\">\\(\\lambda_1\\ne\\lambda_2\\)</span>。由于 <span class=\"math-inline\">\\(A^T=A\\)</span>，</p>\n<div class=\"math-display\">$$\n\\lambda_1[x_1,x_2]=[Ax_1,x_2]=[x_1,Ax_2]=\\lambda_2[x_1,x_2],\n$$</div>\n<p>所以 <span class=\"math-inline\">\\((\\lambda_1-\\lambda_2)[x_1,x_2]=0\\)</span>，又 <span class=\"math-inline\">\\(\\lambda_1\\ne\\lambda_2\\)</span>，故 <span class=\"math-inline\">\\([x_1,x_2]=0\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>正交对角化</h2>\n<p><strong>定理</strong>：设 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(n\\)</span> 阶实对称矩阵，则必存在正交矩阵 <span class=\"math-inline\">\\(P\\)</span>，使</p>\n<div class=\"math-display\">$$\nP^{-1}AP=P^TAP=\\Lambda=\\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n).\n$$</div>\n<p>求正交矩阵 <span class=\"math-inline\">\\(P\\)</span> 的步骤：</p>\n<ol><li>解特征方程 <span class=\"math-inline\">\\(|A-\\lambda E|=0\\)</span>，求出全部特征值（含重数）；</li><li>对每个特征值 <span class=\"math-inline\">\\(\\lambda_i\\)</span>，求 <span class=\"math-inline\">\\((A-\\lambda_iE)x=0\\)</span> 的基础解系；</li><li>不同特征值对应的特征向量已自动正交；对<strong>同一重特征值</strong>对应的多个特征向量作施密特正交化；</li><li>将所有特征向量单位化；</li><li>以它们为列构成正交矩阵 <span class=\"math-inline\">\\(P\\)</span>（列的顺序与 <span class=\"math-inline\">\\(\\Lambda\\)</span> 中特征值顺序一致）。</li></ol>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}\\)</span>，求正交矩阵 <span class=\"math-inline\">\\(P\\)</span> 使 <span class=\"math-inline\">\\(P^TAP=\\Lambda\\)</span>。</p>\n<p>特征值 <span class=\"math-inline\">\\(\\lambda_1=3\\)</span>（特征向量 <span class=\"math-inline\">\\((1,1)^T\\)</span>）、<span class=\"math-inline\">\\(\\lambda_2=1\\)</span>（特征向量 <span class=\"math-inline\">\\((1,-1)^T\\)</span>），它们已正交。单位化：</p>\n<div class=\"math-display\">$$\nP=\\frac{1}{\\sqrt2}\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix}.\n$$</div>\n<p>于是</p>\n<div class=\"math-display\">$$\nP^TAP=\\begin{pmatrix}3&amp;0\\\\0&amp;1\\end{pmatrix}.\n$$</div>\n<h3 class=\"md-h3\">重特征值例题</h3>\n<p>设 <span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;-1&amp;-1\\\\-1&amp;2&amp;-1\\\\-1&amp;-1&amp;2\\end{pmatrix}\\)</span>，求正交矩阵 <span class=\"math-inline\">\\(P\\)</span> 使 <span class=\"math-inline\">\\(P^TAP\\)</span> 为对角矩阵。</p>\n<p><span class=\"math-inline\">\\(|A-\\lambda E|=-\\lambda(\\lambda-3)^2\\)</span>，特征值 <span class=\"math-inline\">\\(\\lambda_1=\\lambda_2=3\\)</span>，<span class=\"math-inline\">\\(\\lambda_3=0\\)</span>。</p>\n<p>对 <span class=\"math-inline\">\\(\\lambda=3\\)</span>：<span class=\"math-inline\">\\(A-3E=\\begin{pmatrix}-1&amp;-1&amp;-1\\\\-1&amp;-1&amp;-1\\\\-1&amp;-1&amp;-1\\end{pmatrix}\\)</span>，同解方程 <span class=\"math-inline\">\\(x_1+x_2+x_3=0\\)</span>，基础解系</p>\n<div class=\"math-display\">$$\n\\xi_1=(-1,1,0)^T,\\qquad \\xi_2=(-1,0,1)^T.\n$$</div>\n<p>它们线性无关但<strong>不正交</strong>，需在重特征值内部正交化：</p>\n<div class=\"math-display\">$$\n\\eta_1=\\xi_1=(-1,1,0)^T,\\qquad\n\\eta_2=\\xi_2-\\frac{[\\xi_2,\\eta_1]}{[\\eta_1,\\eta_1]}\\eta_1\n=\\left(-\\frac12,-\\frac12,1\\right)^T.\n$$</div>\n<p>对 <span class=\"math-inline\">\\(\\lambda=0\\)</span>：解 <span class=\"math-inline\">\\(Ax=0\\)</span> 得特征向量 <span class=\"math-inline\">\\((1,1,1)^T\\)</span>（它与 <span class=\"math-inline\">\\(\\eta_1,\\eta_2\\)</span> 自动正交）。</p>\n<p>单位化得</p>\n<div class=\"math-display\">$$\ne_1=\\frac{1}{\\sqrt2}\\begin{pmatrix}-1\\\\1\\\\0\\end{pmatrix},\\quad\ne_2=\\frac{1}{\\sqrt6}\\begin{pmatrix}-1\\\\-1\\\\2\\end{pmatrix},\\quad\ne_3=\\frac{1}{\\sqrt3}\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix},\n$$</div>\n<p>取 <span class=\"math-inline\">\\(P=(e_1,e_2,e_3)\\)</span>，则 <span class=\"math-inline\">\\(P^TAP=\\operatorname{diag}(3,3,0)\\)</span>。</p>\n<blockquote><p>提示：不同特征值的特征向量已经正交，不必重复正交化；只需在每个重特征值内部做施密特正交化，最后全部单位化。</p></blockquote>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>正交对角化要求 <span class=\"math-inline\">\\(P\\)</span> 是正交矩阵（<span class=\"math-inline\">\\(P^{-1}=P^T\\)</span>），所以每个特征向量必须<strong>单位化</strong>，重特征值内部还要<strong>正交化</strong>。</li><li>只有实对称矩阵才能保证正交对角化；一般矩阵只能用可逆 <span class=\"math-inline\">\\(P\\)</span> 对角化（若可对角化）。</li><li>验证：<span class=\"math-inline\">\\(P^TP=E\\)</span> 且 <span class=\"math-inline\">\\(P^TAP=\\Lambda\\)</span>。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>实对称矩阵：特征值实、不同特征值特征向量正交、一定可对角化。</li><li>存在正交矩阵 <span class=\"math-inline\">\\(P\\)</span> 使 <span class=\"math-inline\">\\(P^TAP=\\Lambda\\)</span>，对角元为特征值。</li><li>步骤：求特征值 → 求特征向量 → 重特征值内部施密特正交化 → 全部单位化。</li></ul>",
          "questions": [
            {
              "id": "ch05-s4-kp1-01",
              "chapter": 5,
              "section": 4,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A$ 为实对称矩阵，$\\lambda_1\\ne\\lambda_2$ 是它的两个特征值，对应的特征向量分别为 $p_1,p_2$，则（ ）。",
              "options": [
                "$p_1,p_2$ 线性相关",
                "$p_1,p_2$ 相互正交",
                "$p_1,p_2$ 成比例",
                "$p_1=p_2$"
              ],
              "answer": [
                1
              ],
              "explanation": "实对称矩阵属于不同特征值的特征向量相互正交：$p_1^Tp_2=0$。"
            },
            {
              "id": "ch05-s4-kp1-02",
              "chapter": 5,
              "section": 4,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "实对称矩阵的特征值（ ）。",
              "options": [
                "都是实数",
                "都是非负实数",
                "都是正数",
                "一定是非实复数"
              ],
              "answer": [
                0
              ],
              "explanation": "实对称矩阵的特征值都是实数；但不一定非负或为正（例如 $\\operatorname{diag}(-1,-2)$ 是实对称矩阵，特征值为负）。"
            },
            {
              "id": "ch05-s4-kp1-03",
              "chapter": 5,
              "section": 4,
              "kp": 1,
              "type": "fill",
              "difficulty": 2,
              "stem": "实对称矩阵 $A$ 的特征值为 $2,2,3$，则它一定有 ____ 个线性无关的特征向量。",
              "answer": [
                "3"
              ],
              "explanation": "实对称矩阵一定可对角化，对每个重特征值也有重数个线性无关特征向量，因此总有 $3$ 个线性无关的特征向量。"
            },
            {
              "id": "ch05-s4-kp2-01",
              "chapter": 5,
              "section": 4,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $A$ 为实对称矩阵，则下列说法不正确的是（ ）。",
              "options": [
                "$A$ 一定可对角化",
                "属于不同特征值的特征向量正交",
                "$A$ 的特征值一定都是非负实数",
                "存在正交矩阵 $P$ 使 $P^TAP$ 为对角矩阵"
              ],
              "answer": [
                2
              ],
              "explanation": "实对称矩阵的特征值都是实数，但不一定是非负实数；例如 $\\operatorname{diag}(-1,2)$ 是实对称矩阵，有负特征值。其余三项都是实对称矩阵的正确性质。"
            },
            {
              "id": "ch05-s4-kp2-02",
              "chapter": 5,
              "section": 4,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设实对称矩阵 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$，则存在正交矩阵 $P$ 使 $P^TAP=$（ ）。",
              "options": [
                "$\\operatorname{diag}(1,1)$",
                "$\\operatorname{diag}(3,1)$",
                "$\\operatorname{diag}(2,2)$",
                "$\\operatorname{diag}(1,3)$（一定按升序排列）"
              ],
              "answer": [
                1
              ],
              "explanation": "$A$ 的特征值为 $3,1$，且 $A$ 实对称，故存在正交矩阵 $P$ 使 $P^TAP=\\operatorname{diag}(3,1)$（对角元为特征值）。"
            }
          ],
          "source": "content/ch05/s04.md"
        },
        {
          "id": "ch05-s5",
          "num": 5,
          "title": "二次型及其标准形",
          "pages": "p.130–135",
          "hours": 2.5,
          "kps": [
            {
              "idx": 1,
              "title": "二次型及其矩阵、合同",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "正交变换化二次型为标准形",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">5.5 二次型及其标准形</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解二次型的矩阵表示与矩阵合同</li><li>会用正交变换把二次型化为标准形</li><li>理解惯性指数与规范形</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>二次型及其矩阵、合同</h2>\n<h3 class=\"md-h3\">二次型与矩阵表示</h3>\n<p>含有 <span class=\"math-inline\">\\(n\\)</span> 个变量 <span class=\"math-inline\">\\(x_1,\\dots,x_n\\)</span> 的二次齐次多项式</p>\n<div class=\"math-display\">$$\nf(x_1,\\dots,x_n)=\\sum_{i=1}^n a_{ii}x_i^2+\\sum_{i&lt;j}2a_{ij}x_ix_j\n$$</div>\n<p>称为<strong>二次型</strong>。令 <span class=\"math-inline\">\\(A=(a_{ij})\\)</span> 为对称矩阵（<span class=\"math-inline\">\\(a_{ij}=a_{ji}\\)</span>），则</p>\n<div class=\"math-display\">$$\nf(x)=x^TAx.\n$$</div>\n<p>因此二次型与实对称矩阵 <span class=\"math-inline\">\\(A\\)</span> 一一对应；矩阵 <span class=\"math-inline\">\\(A\\)</span> 的秩称为二次型的秩。写矩阵时，平方项系数放对角元，交叉项 <span class=\"math-inline\">\\(x_ix_j\\)</span> 的系数<strong>平分</strong>给 <span class=\"math-inline\">\\(a_{ij}\\)</span> 和 <span class=\"math-inline\">\\(a_{ji}\\)</span>。</p>\n<h3 class=\"md-h3\">矩阵合同</h3>\n<p>若存在可逆矩阵 <span class=\"math-inline\">\\(C\\)</span>，使</p>\n<div class=\"math-display\">$$\nB=C^TAC,\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> <strong>合同</strong>。对二次型作可逆线性变换 <span class=\"math-inline\">\\(x=Cy\\)</span>，则</p>\n<div class=\"math-display\">$$\nf=x^TAx=y^T(C^TAC)y=y^TBy,\n$$</div>\n<p>即新二次型的矩阵为 <span class=\"math-inline\">\\(C^TAC\\)</span>。合同关系具有反身性、对称性、传递性，且合同矩阵的秩相同。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>写出二次型 <span class=\"math-inline\">\\(f(x)=2x_1^2+3x_2^2-x_3^2+4x_1x_2-2x_1x_3\\)</span> 的矩阵。</p>\n<p>对角元为平方项系数 <span class=\"math-inline\">\\(2,3,-1\\)</span>；<span class=\"math-inline\">\\(a_{12}=a_{21}=\\frac42=2\\)</span>，<span class=\"math-inline\">\\(a_{13}=a_{31}=\\frac{-2}{2}=-1\\)</span>，<span class=\"math-inline\">\\(a_{23}=a_{32}=0\\)</span>，所以</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}2&amp;2&amp;-1\\\\2&amp;3&amp;0\\\\-1&amp;0&amp;-1\\end{pmatrix}.\n$$</div>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>正交变换化二次型为标准形</h2>\n<p><strong>定理</strong>：任给二次型 <span class=\"math-inline\">\\(f(x)=x^TAx\\)</span>（<span class=\"math-inline\">\\(A^T=A\\)</span>），总有正交变换 <span class=\"math-inline\">\\(x=Py\\)</span>（<span class=\"math-inline\">\\(P\\)</span> 为正交矩阵），使</p>\n<div class=\"math-display\">$$\nf=x^TAx=\\lambda_1y_1^2+\\lambda_2y_2^2+\\cdots+\\lambda_ny_n^2,\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(\\lambda_1,\\dots,\\lambda_n\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的特征值。该形式称为 <span class=\"math-inline\">\\(f\\)</span> 的<strong>标准形</strong>。</p>\n<p>步骤：</p>\n<ol><li>写出二次型的对称矩阵 <span class=\"math-inline\">\\(A\\)</span>；</li><li>求 <span class=\"math-inline\">\\(A\\)</span> 的特征值；</li><li>求对应的特征向量，重特征值内部正交化，全部单位化，构成正交矩阵 <span class=\"math-inline\">\\(P\\)</span>；</li><li>作正交变换 <span class=\"math-inline\">\\(x=Py\\)</span>，得到标准形 <span class=\"math-inline\">\\(\\sum\\lambda_i y_i^2\\)</span>。</li></ol>\n<p><strong>惯性定理</strong>：无论用哪种可逆线性变换化二次型为标准形，标准形中正系数的个数 <span class=\"math-inline\">\\(p\\)</span> 和负系数的个数 <span class=\"math-inline\">\\(q\\)</span> 是唯一确定的，称为<strong>惯性指数</strong>；<span class=\"math-inline\">\\(p+q=R(A)\\)</span>。进一步把正系数化为 <span class=\"math-inline\">\\(1\\)</span>、负系数化为 <span class=\"math-inline\">\\(-1\\)</span>，得到<strong>规范形</strong> <span class=\"math-inline\">\\(y_1^2+\\cdots+y_p^2-y_{p+1}^2-\\cdots-y_{p+q}^2\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>化二次型 <span class=\"math-inline\">\\(f=2x_1^2+2x_2^2+2x_1x_2\\)</span> 为标准形。</p>\n<p>矩阵 <span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}\\)</span>，特征值为 <span class=\"math-inline\">\\(3,1\\)</span>（见 §5.2），正交矩阵 <span class=\"math-inline\">\\(P=\\frac1{\\sqrt2}\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix}\\)</span>。作正交变换 <span class=\"math-inline\">\\(x=Py\\)</span>，得</p>\n<div class=\"math-display\">$$\nf=3y_1^2+y_2^2.\n$$</div>\n<p>正惯性指数 <span class=\"math-inline\">\\(2\\)</span>，负惯性指数 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>写二次型矩阵时交叉项系数要除以 <span class=\"math-inline\">\\(2\\)</span> 分给对称位置。</li><li>正交变换要求 <span class=\"math-inline\">\\(P\\)</span> 为正交矩阵，特征向量要单位化；若重特征值还需正交化。</li><li>标准形中系数是 <span class=\"math-inline\">\\(A\\)</span> 的特征值；用配方法得到的标准形系数则不一定是特征值（下一节 §5.6）。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>二次型 <span class=\"math-inline\">\\(f=x^TAx\\)</span>，<span class=\"math-inline\">\\(A\\)</span> 实对称；可逆线性变换对应矩阵合同 <span class=\"math-inline\">\\(C^TAC\\)</span>。</li><li>正交变换 <span class=\"math-inline\">\\(x=Py\\)</span> 化标准形：系数为 <span class=\"math-inline\">\\(A\\)</span> 的特征值。</li><li>惯性定理：正、负惯性指数不变；规范形由惯性指数唯一确定。</li></ul>",
          "questions": [
            {
              "id": "ch05-s5-kp1-01",
              "chapter": 5,
              "section": 5,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "二次型 $f=2x_1x_2$ 的矩阵为（ ）。",
              "options": [
                "$\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$",
                "$\\begin{pmatrix}2&0\\\\0&2\\end{pmatrix}$",
                "$\\begin{pmatrix}0&2\\\\2&0\\end{pmatrix}$",
                "$\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$"
              ],
              "answer": [
                0
              ],
              "explanation": "交叉项系数 $2$ 平分到对称位置：$a_{12}=a_{21}=1$，平方项系数为 $0$，故矩阵为 $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$。"
            },
            {
              "id": "ch05-s5-kp1-02",
              "chapter": 5,
              "section": 5,
              "kp": 1,
              "type": "fill",
              "difficulty": 1,
              "stem": "二次型 $f=x_1^2+4x_1x_2+3x_2^2$ 的矩阵中 $(1,2)$ 元为 ____。",
              "answer": [
                "2"
              ],
              "explanation": "$f$ 的矩阵 $A$ 满足 $a_{12}=a_{21}=\\frac{4}{2}=2$，$a_{11}=1,a_{22}=3$。"
            },
            {
              "id": "ch05-s5-kp2-01",
              "chapter": 5,
              "section": 5,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "用正交变换 $x=Py$ 把二次型 $f=x^TAx$ 化为标准形后，标准形中平方项的系数是（ ）。",
              "options": [
                "$A$ 的主对角元",
                "$A$ 的特征值",
                "$1,2,\\dots,n$",
                "任意取定的正数"
              ],
              "answer": [
                1
              ],
              "explanation": "$P^TAP=\\Lambda$ 的对角元是 $A$ 的特征值，因此标准形系数为 $A$ 的特征值。"
            },
            {
              "id": "ch05-s5-kp2-02",
              "chapter": 5,
              "section": 5,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "二次型 $f=2x_1^2+2x_2^2+2x_1x_2$ 经正交变换化得的标准形为（ ）。",
              "options": [
                "$3y_1^2+y_2^2$",
                "$y_1^2+y_2^2$",
                "$2y_1^2+2y_2^2$",
                "$3y_1^2+3y_2^2$"
              ],
              "answer": [
                0
              ],
              "explanation": "矩阵 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ 的特征值为 $3,1$，故标准形为 $3y_1^2+y_2^2$。"
            },
            {
              "id": "ch05-s5-kp2-03",
              "chapter": 5,
              "section": 5,
              "kp": 2,
              "type": "fill",
              "difficulty": 1,
              "stem": "二次型 $f=2x_1^2+2x_2^2+2x_1x_2$ 的秩为 ____。",
              "answer": [
                "2"
              ],
              "explanation": "矩阵 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$，$|A|=3\\ne0$，故 $R(A)=2$，二次型的秩为 $2$。"
            }
          ],
          "source": "content/ch05/s05.md"
        },
        {
          "id": "ch05-s6",
          "num": 6,
          "title": "用配方法化二次型成标准形",
          "pages": "p.135–136",
          "hours": 1.5,
          "kps": [
            {
              "idx": 1,
              "title": "含平方项的情形的配方",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "仅含交叉项的情形的配方",
              "anchor": "kp-2"
            },
            {
              "idx": 3,
              "title": "配方法与正交变换法的比较",
              "anchor": "kp-3"
            }
          ],
          "html": "<h1 class=\"md-h1\">5.6 用配方法化二次型成标准形</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>掌握用配方法化二次型为标准形</li><li>会分清含平方项与仅含交叉项两种情形</li><li>会写出对应的可逆线性变换</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>含平方项的情形的配方</h2>\n<h3 class=\"md-h3\">方法</h3>\n<ol><li>如果二次型中有某个平方项 <span class=\"math-inline\">\\(a_{ii}x_i^2\\)</span>（<span class=\"math-inline\">\\(a_{ii}\\ne0\\)</span>），先把所有含 <span class=\"math-inline\">\\(x_i\\)</span> 的项集中，配成完全平方：</li></ol>\n<div class=\"math-display\">$$\n   a_{ii}x_i^2+2\\sum_{j\\ne i}a_{ij}x_ix_j\n   =a_{ii}\\left(x_i+\\frac{1}{a_{ii}}\\sum_{j\\ne i}a_{ij}x_j\\right)^2-\\frac{1}{a_{ii}}\\left(\\sum_{j\\ne i}a_{ij}x_j\\right)^2.\n   $$</div>\n<ol><li>令 <span class=\"math-inline\">\\(y_i=x_i+\\frac{1}{a_{ii}}\\sum_{j\\ne i}a_{ij}x_j\\)</span>，其余变量不变；</li><li>对剩余变量重复上述步骤，直到只剩平方项或零。</li></ol>\n<p>这个变换是可逆的（三角变换，行列式为 <span class=\"math-inline\">\\(1\\)</span> 或常数），所以不改变二次型的秩。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>化 <span class=\"math-inline\">\\(f=x_1^2+2x_2^2+3x_3^2+4x_1x_2\\)</span> 为标准形。</p>\n<p>把含 <span class=\"math-inline\">\\(x_1\\)</span> 的项配方：</p>\n<div class=\"math-display\">$$\nf=(x_1+2x_2)^2-4x_2^2+2x_2^2+3x_3^2=(x_1+2x_2)^2-2x_2^2+3x_3^2.\n$$</div>\n<p>令</p>\n<div class=\"math-display\">$$\n\\begin{cases}y_1=x_1+2x_2,\\\\ y_2=x_2,\\\\ y_3=x_3,\\end{cases}\n\\quad\\text{即}\\quad\n\\begin{cases}x_1=y_1-2y_2,\\\\ x_2=y_2,\\\\ x_3=y_3,\\end{cases}\n$$</div>\n<p>则 <span class=\"math-inline\">\\(f=y_1^2-2y_2^2+3y_3^2\\)</span>。所求变换可逆（<span class=\"math-inline\">\\(x=Cy\\)</span>，<span class=\"math-inline\">\\(C=\\begin{pmatrix}1&amp;-2&amp;0\\\\0&amp;1&amp;0\\\\0&amp;0&amp;1\\end{pmatrix}\\)</span>），标准形为 <span class=\"math-inline\">\\(y_1^2-2y_2^2+3y_3^2\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>仅含交叉项的情形的配方</h2>\n<p>若二次型中没有平方项，但含有交叉项 <span class=\"math-inline\">\\(a_{ij}x_ix_j\\)</span>（<span class=\"math-inline\">\\(a_{ij}\\ne0\\)</span>），先作可逆代换</p>\n<div class=\"math-display\">$$\nx_i=y_i+y_j,\\qquad x_j=y_i-y_j,\\qquad x_k=y_k\\ (k\\ne i,j).\n$$</div>\n<p>则</p>\n<div class=\"math-display\">$$\nx_ix_j=(y_i+y_j)(y_i-y_j)=y_i^2-y_j^2,\n$$</div>\n<p>从而产生平方项，再按知识点 1 的方法配方。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>化 <span class=\"math-inline\">\\(f=2x_1x_2\\)</span> 为标准形。</p>\n<p>令 <span class=\"math-inline\">\\(x_1=y_1+y_2\\)</span>，<span class=\"math-inline\">\\(x_2=y_1-y_2\\)</span>，则</p>\n<div class=\"math-display\">$$\nf=2(y_1+y_2)(y_1-y_2)=2y_1^2-2y_2^2.\n$$</div>\n<p>变换矩阵 <span class=\"math-inline\">\\(C=\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(|C|=-2\\ne0\\)</span>，可逆；标准形为 <span class=\"math-inline\">\\(2y_1^2-2y_2^2\\)</span>。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>配方法与正交变换法的比较</h2>\n<div class=\"table-wrap\"><table><thead><tr><th>方法</th><th>变换类型</th><th>标准形系数</th><th>特点</th></tr></thead><tbody><tr><td>正交变换法</td><td>正交变换（保持长度）</td><td>特征值</td><td>适合几何分析与对称矩阵对角化</td></tr><tr><td>配方法</td><td>一般可逆线性变换</td><td>依赖配方过程，不唯一</td><td>计算快，求规范形与惯性指数方便</td></tr></tbody></table></div>\n<p>两种方法得到标准形的系数不同，但<strong>正、负惯性指数相同</strong>（惯性定理）。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>配方时一定要把含某个变量的所有项集中，再配成完全平方，注意减去多出来的项。</li><li>仅含交叉项时，<span class=\"math-inline\">\\(x_i=y_i+y_j,x_j=y_i-y_j\\)</span> 会产生 <span class=\"math-inline\">\\(y_i^2-y_j^2\\)</span>，系数要算对。</li><li>变换必须可逆；写出 <span class=\"math-inline\">\\(x=Cy\\)</span> 后检查 <span class=\"math-inline\">\\(|C|\\ne0\\)</span>。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>有平方项：对 <span class=\"math-inline\">\\(x_i\\)</span> 集中配方，逐次消去变量。</li><li>无平方项：先作 <span class=\"math-inline\">\\(x_i=y_i+y_j,x_j=y_i-y_j\\)</span> 制造平方项，再配方。</li><li>配方法给出可逆线性变换与标准形；惯性指数保持不变。</li></ul>",
          "questions": [
            {
              "id": "ch05-s6-kp1-01",
              "chapter": 5,
              "section": 6,
              "kp": 1,
              "type": "fill",
              "difficulty": 1,
              "stem": "配方：$x_1^2+4x_1x_2+5x_2^2=(x_1+2x_2)^2+$ ____ $x_2^2$。",
              "answer": [
                "1"
              ],
              "explanation": "$(x_1+2x_2)^2=x_1^2+4x_1x_2+4x_2^2$，原式与之相差 $x_2^2$，故填 $1$。"
            },
            {
              "id": "ch05-s6-kp1-02",
              "chapter": 5,
              "section": 6,
              "kp": 1,
              "type": "fill",
              "difficulty": 2,
              "stem": "把 $f=x_1^2+2x_2^2+3x_3^2+4x_1x_2$ 配方为 $y_1^2+a y_2^2+3y_3^2$（其中 $y_1=x_1+2x_2$），则 $a=$ ____。",
              "answer": [
                "-2"
              ],
              "explanation": "$f=(x_1+2x_2)^2-4x_2^2+2x_2^2+3x_3^2=y_1^2-2y_2^2+3y_3^2$，故 $a=-2$。"
            },
            {
              "id": "ch05-s6-kp2-01",
              "chapter": 5,
              "section": 6,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "当二次型没有平方项、只有交叉项时，配方法的第一步常作代换 $x_i=y_i+y_j$，$x_j=y_i-y_j$，其目的是（ ）。",
              "options": [
                "消去变量 $x_i$",
                "产生平方项，便于后续配方",
                "把二次型变成零",
                "使变换矩阵成为正交矩阵"
              ],
              "answer": [
                1
              ],
              "explanation": "$x_ix_j=(y_i+y_j)(y_i-y_j)=y_i^2-y_j^2$，从而产生平方项，之后可按含平方项的方法继续配方。"
            },
            {
              "id": "ch05-s6-kp2-02",
              "chapter": 5,
              "section": 6,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "二次型 $f=2x_1x_2$ 经代换 $x_1=y_1+y_2$，$x_2=y_1-y_2$ 化为标准形 $2y_1^2+a y_2^2$，则 $a=$ ____。",
              "answer": [
                "-2"
              ],
              "explanation": "$2x_1x_2=2(y_1+y_2)(y_1-y_2)=2y_1^2-2y_2^2$，故 $a=-2$。"
            },
            {
              "id": "ch05-s6-kp3-01",
              "chapter": 5,
              "section": 6,
              "kp": 3,
              "type": "single",
              "difficulty": 2,
              "stem": "用配方法化二次型为标准形时，得到的线性变换（ ）。",
              "options": [
                "一定是正交变换",
                "是可逆线性变换，但不一定是正交变换",
                "可能不可逆",
                "一定是单位变换"
              ],
              "answer": [
                1
              ],
              "explanation": "配方法所作的代换是可逆线性变换（三角或 $x_i=y_i+y_j,x_j=y_i-y_j$ 型，行列式非零），因此保持秩与惯性指数，但不一定是正交变换。"
            }
          ],
          "source": "content/ch05/s06.md"
        },
        {
          "id": "ch05-s7",
          "num": 7,
          "title": "正定二次型",
          "pages": "p.136–141",
          "hours": 1.5,
          "kps": [
            {
              "idx": 1,
              "title": "正定定义与特征值判别",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "顺序主子式判别法",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">5.7 正定二次型</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解正定二次型与正定矩阵的定义</li><li>掌握特征值判别法与顺序主子式判别法</li><li>会判断含参数二次型的正定性</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>正定定义与特征值判别</h2>\n<p>设二次型 <span class=\"math-inline\">\\(f(x)=x^TAx\\)</span>（<span class=\"math-inline\">\\(A\\)</span> 为实对称矩阵）。若对任意 <span class=\"math-inline\">\\(x\\ne0\\)</span>，都有</p>\n<div class=\"math-display\">$$\nf(x)&gt;0,\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(f\\)</span> 为<strong>正定二次型</strong>，称 <span class=\"math-inline\">\\(A\\)</span> 为<strong>正定矩阵</strong>（记作 <span class=\"math-inline\">\\(A\\)</span> 正定）。</p>\n<p>正定的等价条件（<span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(n\\)</span> 阶实对称矩阵）：</p>\n<ol><li><span class=\"math-inline\">\\(f\\)</span> 的标准形中 <span class=\"math-inline\">\\(n\\)</span> 个系数全为正，即正惯性指数 <span class=\"math-inline\">\\(p=n\\)</span>；</li><li><span class=\"math-inline\">\\(A\\)</span> 的特征值全为正；</li><li><span class=\"math-inline\">\\(A\\)</span> 与单位矩阵 <span class=\"math-inline\">\\(E\\)</span> 合同；</li><li><span class=\"math-inline\">\\(A\\)</span> 的各阶顺序主子式全为正（Sylvester 判别法）。</li></ol>\n<p>必要条件（常用于快速判断不正定）：</p>\n<ul><li>正定矩阵的主对角元全为正；</li><li>正定矩阵的行列式大于 <span class=\"math-inline\">\\(0\\)</span>；</li><li>正定矩阵可逆。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(f(x_1,x_2)=x_1^2+2x_2^2+2tx_1x_2\\)</span>，问 <span class=\"math-inline\">\\(t\\)</span> 取何值时 <span class=\"math-inline\">\\(f\\)</span> 正定？</p>\n<p>二次型矩阵</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}1&amp;t\\\\t&amp;2\\end{pmatrix}.\n$$</div>\n<p><span class=\"math-inline\">\\(A\\)</span> 正定 <span class=\"math-inline\">\\(\\iff\\)</span> 一阶顺序主子式 <span class=\"math-inline\">\\(1&gt;0\\)</span> 且二阶顺序主子式 <span class=\"math-inline\">\\(\\begin{vmatrix}1&amp;t\\\\t&amp;2\\end{vmatrix}=2-t^2&gt;0\\)</span>，即</p>\n<div class=\"math-display\">$$\n-\\sqrt2&lt;t&lt;\\sqrt2.\n$$</div>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>顺序主子式判别法</h2>\n<p><span class=\"math-inline\">\\(n\\)</span> 阶实对称矩阵 <span class=\"math-inline\">\\(A=(a_{ij})\\)</span> 正定的充要条件是它的各阶（顺序）主子式全大于零：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}a_{11}\\end{vmatrix}&gt;0,\\quad\n\\begin{vmatrix}a_{11}&amp;a_{12}\\\\a_{21}&amp;a_{22}\\end{vmatrix}&gt;0,\\quad\\dots,\\quad\n|A|&gt;0.\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(k\\)</span> 阶顺序主子式是 <span class=\"math-inline\">\\(A\\)</span> 的左上角 <span class=\"math-inline\">\\(k\\times k\\)</span> 子矩阵的行列式。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;1&amp;0\\\\1&amp;2&amp;1\\\\0&amp;1&amp;2\\end{pmatrix}\\)</span> 是否正定。</p>\n<p>一阶顺序主子式：<span class=\"math-inline\">\\(2&gt;0\\)</span>； 二阶：<span class=\"math-inline\">\\(\\begin{vmatrix}2&amp;1\\\\1&amp;2\\end{vmatrix}=3&gt;0\\)</span>； 三阶：<span class=\"math-inline\">\\(|A|=2(4-1)-1(2-0)=6-2=4&gt;0\\)</span>。 各阶顺序主子式全为正，故 <span class=\"math-inline\">\\(A\\)</span> 正定。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>顺序主子式是从左上角开始的 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span> 阶子式，不是任意子式。</li><li>只验证一阶、二阶顺序主子式不够，必须验证到 <span class=\"math-inline\">\\(n\\)</span> 阶。</li><li><span class=\"math-inline\">\\(A\\)</span> 正定一定是对称矩阵；特征值判别时不要漏掉重根。</li><li>正定与半正定不同：半正定只要求 <span class=\"math-inline\">\\(f(x)\\ge0\\)</span>（特征值 <span class=\"math-inline\">\\(\\ge0\\)</span>），允许特征值为 <span class=\"math-inline\">\\(0\\)</span>。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>正定：<span class=\"math-inline\">\\(\\forall x\\ne0,\\ x^TAx&gt;0\\)</span>。</li><li>判别：特征值全正 <span class=\"math-inline\">\\(\\iff\\)</span> 正惯性指数 <span class=\"math-inline\">\\(n\\)</span> <span class=\"math-inline\">\\(\\iff\\)</span> 各阶顺序主子式全正 <span class=\"math-inline\">\\(\\iff A\\simeq E\\)</span>。</li><li>必要条件：对角元为正、<span class=\"math-inline\">\\(|A|&gt;0\\)</span>。</li></ul>",
          "questions": [
            {
              "id": "ch05-s7-kp1-01",
              "chapter": 5,
              "section": 7,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "若 $A$ 为正定矩阵，则 $A$ 的特征值（ ）。",
              "options": [
                "全为 $0$",
                "全为非负数",
                "全为正数",
                "可以有正有负"
              ],
              "answer": [
                2
              ],
              "explanation": "正定 $\\iff$ 标准形系数（即特征值）全为正。"
            },
            {
              "id": "ch05-s7-kp1-02",
              "chapter": 5,
              "section": 7,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A$ 为正定矩阵，则下列结论正确的是（ ）。",
              "options": [
                "$A$ 的主对角元全为正",
                "$A$ 的行列式可以为负",
                "$A$ 一定有特征值 $0$",
                "$A$ 一定是对角矩阵"
              ],
              "answer": [
                0
              ],
              "explanation": "正定矩阵的必要条件：主对角元全为正（取 $x=e_i$ 得 $a_{ii}=e_i^TAe_i>0$）；另外 $|A|>0$、特征值全正、一定可逆。"
            },
            {
              "id": "ch05-s7-kp2-01",
              "chapter": 5,
              "section": 7,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "$n$ 阶实对称矩阵 $A$ 正定的充要条件是（ ）。",
              "options": [
                "$A$ 的各阶顺序主子式全为正",
                "$|A|>0$",
                "主对角元全为正",
                "$R(A)=n$"
              ],
              "answer": [
                0
              ],
              "explanation": "Sylvester 判别法：实对称矩阵正定 $\\iff$ 各阶顺序主子式全大于 $0$。"
            },
            {
              "id": "ch05-s7-kp2-02",
              "chapter": 5,
              "section": 7,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "二次型 $f=x_1^2+2x_2^2+2tx_1x_2$ 正定当且仅当 $t^2<$ ____。",
              "answer": [
                "2"
              ],
              "explanation": "矩阵 $\\begin{pmatrix}1&t\\\\t&2\\end{pmatrix}$ 正定 $\\iff 1>0$ 且 $2-t^2>0$，即 $t^2<2$。"
            },
            {
              "id": "ch05-s7-kp2-03",
              "chapter": 5,
              "section": 7,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "下列矩阵中，不是正定矩阵的是（ ）。",
              "options": [
                "$\\begin{pmatrix}1&0\\\\0&2\\end{pmatrix}$",
                "$\\begin{pmatrix}2&0\\\\0&1\\end{pmatrix}$",
                "$\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$",
                "$\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$"
              ],
              "answer": [
                2
              ],
              "explanation": "$\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ 的一阶顺序主子式为 $1>0$，但二阶顺序主子式 $|A|=1-4=-3<0$，故不正定；其余矩阵均正定。"
            }
          ],
          "source": "content/ch05/s07.md"
        }
      ]
    },
    {
      "id": "ch06",
      "num": 6,
      "title": "线性空间与线性变换",
      "pages": "p.142–159",
      "hours": 12,
      "sections": [
        {
          "id": "ch06-s1",
          "num": 1,
          "title": "线性空间的定义与性质",
          "pages": "p.142–146",
          "hours": 2,
          "kps": [
            {
              "idx": 1,
              "title": "线性空间的定义与例子",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "子空间及其判定",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">6.1 线性空间的定义与性质</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解线性空间的定义与八条运算律</li><li>掌握线性空间的典型例子</li><li>掌握子空间的定义与判定定理</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>线性空间的定义与例子</h2>\n<h3 class=\"md-h3\">定义</h3>\n<p>设 <span class=\"math-inline\">\\(V\\)</span> 是一个非空集合，<span class=\"math-inline\">\\(\\mathbb R\\)</span> 为实数域。如果在 <span class=\"math-inline\">\\(V\\)</span> 中定义了两种运算：</p>\n<ul><li><strong>加法</strong>：对任意 <span class=\"math-inline\">\\(\\alpha,\\beta\\in V\\)</span>，有唯一的 <span class=\"math-inline\">\\(\\alpha+\\beta\\in V\\)</span>；</li><li><strong>数乘</strong>：对任意 <span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span> 与 <span class=\"math-inline\">\\(\\alpha\\in V\\)</span>，有唯一的 <span class=\"math-inline\">\\(\\lambda\\alpha\\in V\\)</span>；</li></ul>\n<p>并且满足以下八条运算律（对任意 <span class=\"math-inline\">\\(\\alpha,\\beta,\\gamma\\in V\\)</span>，<span class=\"math-inline\">\\(\\lambda,\\mu\\in\\mathbb R\\)</span>）：</p>\n<ol><li><span class=\"math-inline\">\\(\\alpha+\\beta=\\beta+\\alpha\\)</span>；</li><li><span class=\"math-inline\">\\((\\alpha+\\beta)+\\gamma=\\alpha+(\\beta+\\gamma)\\)</span>；</li><li>存在零元素 <span class=\"math-inline\">\\(0\\in V\\)</span>，使 <span class=\"math-inline\">\\(\\alpha+0=\\alpha\\)</span>；</li><li>对每个 <span class=\"math-inline\">\\(\\alpha\\)</span> 存在负元素 <span class=\"math-inline\">\\(-\\alpha\\)</span>，使 <span class=\"math-inline\">\\(\\alpha+(-\\alpha)=0\\)</span>；</li><li><span class=\"math-inline\">\\(1\\alpha=\\alpha\\)</span>；</li><li><span class=\"math-inline\">\\(\\lambda(\\mu\\alpha)=(\\lambda\\mu)\\alpha\\)</span>；</li><li><span class=\"math-inline\">\\((\\lambda+\\mu)\\alpha=\\lambda\\alpha+\\mu\\alpha\\)</span>；</li><li><span class=\"math-inline\">\\(\\lambda(\\alpha+\\beta)=\\lambda\\alpha+\\lambda\\beta\\)</span>。</li></ol>\n<p>则称 <span class=\"math-inline\">\\(V\\)</span> 为<strong>线性空间</strong>（或向量空间），<span class=\"math-inline\">\\(V\\)</span> 中的元素统称为<strong>向量</strong>（不一定是通常意义下的 <span class=\"math-inline\">\\(n\\)</span> 维数组）。</p>\n<p>基本性质：零元素唯一；负元素唯一；<span class=\"math-inline\">\\(0\\alpha=0\\)</span>；<span class=\"math-inline\">\\(\\lambda0=0\\)</span>；<span class=\"math-inline\">\\((-1)\\alpha=-\\alpha\\)</span>；若 <span class=\"math-inline\">\\(\\lambda\\alpha=0\\)</span> 则 <span class=\"math-inline\">\\(\\lambda=0\\)</span> 或 <span class=\"math-inline\">\\(\\alpha=0\\)</span>。</p>\n<h3 class=\"md-h3\">典型例子</h3>\n<ul><li><span class=\"math-inline\">\\(\\mathbb R^n\\)</span>：通常的 <span class=\"math-inline\">\\(n\\)</span> 维向量空间；</li><li>矩阵空间 <span class=\"math-inline\">\\(M_{m\\times n}(\\mathbb R)\\)</span>：所有 <span class=\"math-inline\">\\(m\\times n\\)</span> 实矩阵，按矩阵加法与数乘；</li><li>多项式空间 <span class=\"math-inline\">\\(P_n[x]\\)</span>：次数不超过 <span class=\"math-inline\">\\(n\\)</span> 的多项式（含零多项式）；它的基与维数下一节会讲；全体多项式空间 <span class=\"math-inline\">\\(P[x]\\)</span> 也是线性空间；</li><li>函数空间：闭区间 <span class=\"math-inline\">\\([a,b]\\)</span> 上全体实连续函数（或全体实函数），按函数加法与数乘；</li><li>齐次线性方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解空间 <span class=\"math-inline\">\\(S\\)</span>。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断集合 <span class=\"math-inline\">\\(V=\\{(x_1,x_2)\\in\\mathbb R^2\\mid x_2=x_1^2\\}\\)</span> 在通常的向量加法与数乘下是否为线性空间。</p>\n<p>取 <span class=\"math-inline\">\\(\\alpha=(1,1)\\in V\\)</span>，则 <span class=\"math-inline\">\\((-1)\\alpha=(-1,-1)\\)</span>，但 <span class=\"math-inline\">\\((-1)^2=1\\ne-1\\)</span>，故数乘不封闭，<span class=\"math-inline\">\\(V\\)</span> 不是线性空间（也不是子空间）。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>子空间及其判定</h2>\n<h3 class=\"md-h3\">定义</h3>\n<p>设 <span class=\"math-inline\">\\(V\\)</span> 是线性空间，<span class=\"math-inline\">\\(L\\)</span> 是 <span class=\"math-inline\">\\(V\\)</span> 的一个非空子集，如果 <span class=\"math-inline\">\\(L\\)</span> 对于 <span class=\"math-inline\">\\(V\\)</span> 中所定义的加法与数乘两种运算也构成一个线性空间，则称 <span class=\"math-inline\">\\(L\\)</span> 为 <span class=\"math-inline\">\\(V\\)</span> 的<strong>子空间</strong>。</p>\n<p><strong>定理（子空间判定）</strong>：线性空间 <span class=\"math-inline\">\\(V\\)</span> 的非空子集 <span class=\"math-inline\">\\(L\\)</span> 构成子空间的充分必要条件是：<span class=\"math-inline\">\\(L\\)</span> 对加法和数乘两种运算封闭，即</p>\n<ul><li>若 <span class=\"math-inline\">\\(\\alpha,\\beta\\in L\\)</span>，则 <span class=\"math-inline\">\\(\\alpha+\\beta\\in L\\)</span>；</li><li>若 <span class=\"math-inline\">\\(\\alpha\\in L\\)</span>，<span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span>，则 <span class=\"math-inline\">\\(\\lambda\\alpha\\in L\\)</span>。</li></ul>\n<p>（也可用合二为一的条件：对任意 <span class=\"math-inline\">\\(\\alpha,\\beta\\in L\\)</span>，<span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span>，有 <span class=\"math-inline\">\\(\\lambda\\alpha+\\beta\\in L\\)</span>。）</p>\n<h3 class=\"md-h3\">常见例子</h3>\n<ul><li>零子空间 <span class=\"math-inline\">\\(\\{0\\}\\)</span> 和 <span class=\"math-inline\">\\(V\\)</span> 本身都是子空间；</li><li>齐次方程组的解空间是 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 的子空间；</li><li>全体偶次多项式在多项式加法与数乘下构成子空间；</li><li>非齐次方程组 <span class=\"math-inline\">\\(Ax=b\\)</span>（<span class=\"math-inline\">\\(b\\ne0\\)</span>）的解集不是子空间（不含零向量，且对加法不封闭）。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(L=\\{(x_1,x_2,x_3)^T\\in\\mathbb R^3\\mid x_1+2x_2=0\\}\\)</span> 是否为 <span class=\"math-inline\">\\(\\mathbb R^3\\)</span> 的子空间。</p>\n<p>任取 <span class=\"math-inline\">\\(\\alpha,\\beta\\in L\\)</span>，有 <span class=\"math-inline\">\\(\\alpha_1+2\\alpha_2=0\\)</span>、<span class=\"math-inline\">\\(\\beta_1+2\\beta_2=0\\)</span>，则 <span class=\"math-inline\">\\((\\alpha+\\beta)_1+2(\\alpha+\\beta)_2=0\\)</span>，所以 <span class=\"math-inline\">\\(\\alpha+\\beta\\in L\\)</span>；对任意 <span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span>，<span class=\"math-inline\">\\((\\lambda\\alpha)_1+2(\\lambda\\alpha)_2=\\lambda(\\alpha_1+2\\alpha_2)=0\\)</span>，所以 <span class=\"math-inline\">\\(\\lambda\\alpha\\in L\\)</span>。故 <span class=\"math-inline\">\\(L\\)</span> 是子空间（它是齐次方程 <span class=\"math-inline\">\\(x_1+2x_2=0\\)</span> 的解空间）。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>证明是线性空间要验证完整的八条运算律；证明是子空间只需验证非空 + 对加法和数乘封闭。</li><li>验证子空间时，“数乘封闭”和“加法封闭”缺一不可。</li><li>集合中是否含零向量可作为快速否定：不含零向量的子集不可能是子空间。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>线性空间：非空集合 + 加法与数乘 + 八条运算律；元素是抽象的“向量”。</li><li>典型空间：<span class=\"math-inline\">\\(\\mathbb R^n\\)</span>、矩阵空间、多项式空间、函数空间、解空间。</li><li>子空间判定：非空且对加法、数乘封闭。</li></ul>",
          "questions": [
            {
              "id": "ch06-s1-kp1-01",
              "chapter": 6,
              "section": 1,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "下列集合按通常的加法与数乘运算，不构成线性空间的是（　）。",
              "options": [
                "全体 $n$ 阶实矩阵",
                "次数不超过 $n$ 的实系数多项式（含零多项式）",
                "次数恰好等于 $n$ 的实系数多项式全体",
                "齐次线性方程组 $Ax=0$ 的解集"
              ],
              "answer": [
                2
              ],
              "explanation": "次数恰好为 $n$ 的多项式相加或数乘可能降次，甚至变为零多项式，所得结果不再属于该集合，运算不封闭；其余三项都满足线性空间的八条运算律。"
            },
            {
              "id": "ch06-s1-kp1-02",
              "chapter": 6,
              "section": 1,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $V$ 是线性空间，$\\alpha\\in V$，$0$ 表示零元素，则 $0\\alpha=$（　）。",
              "options": [
                "$0$",
                "$\\alpha$",
                "$-\\alpha$",
                "$-1$"
              ],
              "answer": [
                0
              ],
              "explanation": "由数乘运算律，$0\\alpha=(0+0)\\alpha=0\\alpha+0\\alpha$，两边加上 $0\\alpha$ 的负元素得 $0\\alpha=0$（零元素）。"
            },
            {
              "id": "ch06-s1-kp1-03",
              "chapter": 6,
              "section": 1,
              "kp": 1,
              "type": "fill",
              "difficulty": 1,
              "stem": "设 $V$ 是实线性空间，$\\alpha\\in V$ 且 $\\alpha\\ne0$。若 $\\lambda\\alpha=0$，则 $\\lambda=$ ____。",
              "answer": [
                "0"
              ],
              "explanation": "线性空间的基本性质：若 $\\lambda\\alpha=0$，则 $\\lambda=0$ 或 $\\alpha=0$。现在 $\\alpha\\ne0$，所以只能 $\\lambda=0$。"
            },
            {
              "id": "ch06-s1-kp2-01",
              "chapter": 6,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "下列 $\\mathbb R^3$ 的子集中，构成 $\\mathbb R^3$ 的子空间的是（　）。",
              "options": [
                "$\\{(x_1,x_2,x_3)^T\\mid x_1+x_2+x_3=1\\}$",
                "$\\{(x_1,x_2,x_3)^T\\mid x_1=x_2=x_3\\}$",
                "$\\{(x_1,x_2,x_3)^T\\mid x_1x_2=0\\}$",
                "$\\{(x_1,x_2,x_3)^T\\mid x_1=1\\}$"
              ],
              "answer": [
                1
              ],
              "explanation": "$\\{(t,t,t)^T\\mid t\\in\\mathbb R\\}$ 对加法和数乘都封闭，是子空间。含 $x_1=1$ 或 $x_1+x_2+x_3=1$ 的集合不含零向量；$x_1x_2=0$ 对加法不封闭，如 $(1,0,0)^T+(0,1,0)^T=(1,1,0)^T$ 不在集合中。"
            },
            {
              "id": "ch06-s1-kp2-02",
              "chapter": 6,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $Ax=b$ 是非齐次线性方程组（$b\\ne0$），则其解集不是 $\\mathbb R^n$ 的子空间，最直接的原因是（　）。",
              "options": [
                "解集不含零向量，且对加法和数乘不封闭",
                "解集中向量个数不是无穷多个",
                "子空间必须是空集",
                "线性方程组的解只能用矩阵表示"
              ],
              "answer": [
                0
              ],
              "explanation": "非齐次方程组的解集不含零向量；两个解之和也不再是解，因此对加法不封闭，不能构成子空间。"
            },
            {
              "id": "ch06-s1-kp2-03",
              "chapter": 6,
              "section": 1,
              "kp": 2,
              "type": "multi",
              "difficulty": 2,
              "stem": "下列 $\\mathbb R^2$ 的子集中，是 $\\mathbb R^2$ 的子空间的有（　）。",
              "options": [
                "$\\{(x,0)^T\\mid x\\in\\mathbb R\\}$",
                "$\\{(0,y)^T\\mid y\\in\\mathbb R\\}$",
                "$\\{(x,1)^T\\mid x\\in\\mathbb R\\}$",
                "$\\{(x,x^2)^T\\mid x\\in\\mathbb R\\}$"
              ],
              "answer": [
                0,
                1
              ],
              "explanation": "前两个集合分别对应 $x$ 轴和 $y$ 轴，对加法、数乘封闭，都是子空间；第三个不含零向量；第四个不封闭，如 $(1,1)^T+(2,4)^T=(3,5)^T$ 不在集合中。"
            }
          ],
          "source": "content/ch06/s01.md"
        },
        {
          "id": "ch06-s2",
          "num": 2,
          "title": "维数、基与坐标",
          "pages": "p.146–148",
          "hours": 2,
          "kps": [
            {
              "idx": 1,
              "title": "基与维数",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "坐标与同构",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">6.2 维数、基与坐标</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解线性空间的基与维数</li><li>会求常见线性空间的基与维数</li><li>理解坐标的唯一性以及 <span class=\"math-inline\">\\(V_n\\)</span> 与 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 的同构</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>基与维数</h2>\n<p>设 <span class=\"math-inline\">\\(V\\)</span> 为线性空间，若存在 <span class=\"math-inline\">\\(n\\)</span> 个向量 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\in V\\)</span>，满足：</p>\n<ol><li><span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span> 线性无关；</li><li><span class=\"math-inline\">\\(V\\)</span> 中任意向量都可由 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span> 线性表示；</li></ol>\n<p>则称 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span> 为 <span class=\"math-inline\">\\(V\\)</span> 的一个<strong>基</strong>，<span class=\"math-inline\">\\(n\\)</span> 称为 <span class=\"math-inline\">\\(V\\)</span> 的<strong>维数</strong>，记作 <span class=\"math-inline\">\\(\\dim V=n\\)</span>，并称 <span class=\"math-inline\">\\(V\\)</span> 为 <span class=\"math-inline\">\\(n\\)</span> 维线性空间（记作 <span class=\"math-inline\">\\(V_n\\)</span>）。若 <span class=\"math-inline\">\\(V\\)</span> 中不存在有限个向量构成基，则称为无限维空间；规定零空间 <span class=\"math-inline\">\\(\\{0\\}\\)</span> 的维数为 <span class=\"math-inline\">\\(0\\)</span>（它没有基）。</p>\n<p>要点：</p>\n<ul><li>基不唯一，但基中向量的个数（维数）是唯一的；</li><li>线性无关、能生成整个空间，是“基”的两大要素；</li><li>第四章的向量空间 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 及其子空间的基、维数与本章一致。</li></ul>\n<h3 class=\"md-h3\">常见线性空间的基与维数</h3>\n<div class=\"table-wrap\"><table><thead><tr><th>空间</th><th>一个基</th><th>维数</th></tr></thead><tbody><tr><td><span class=\"math-inline\">\\(\\mathbb R^n\\)</span></td><td><span class=\"math-inline\">\\(e_1,e_2,\\dots,e_n\\)</span></td><td><span class=\"math-inline\">\\(n\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(M_{m\\times n}(\\mathbb R)\\)</span></td><td>矩阵单位 <span class=\"math-inline\">\\(E_{ij}\\)</span>（仅 <span class=\"math-inline\">\\((i,j)\\)</span> 元为 1）</td><td><span class=\"math-inline\">\\(mn\\)</span></td></tr><tr><td><span class=\"math-inline\">\\(P_n[x]\\)</span>（次数 <span class=\"math-inline\">\\(\\le n\\)</span> 的多项式）</td><td><span class=\"math-inline\">\\(1,x,x^2,\\dots,x^n\\)</span></td><td><span class=\"math-inline\">\\(n+1\\)</span></td></tr><tr><td>齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解空间（<span class=\"math-inline\">\\(n\\)</span> 元，<span class=\"math-inline\">\\(R(A)=r\\)</span>）</td><td>基础解系</td><td><span class=\"math-inline\">\\(n-r\\)</span></td></tr><tr><td>由向量组生成的子空间</td><td>其最大无关组</td><td>向量组的秩</td></tr></tbody></table></div>\n<h3 class=\"md-h3\">例题</h3>\n<p>求多项式空间 <span class=\"math-inline\">\\(P_2[x]=\\{a_0+a_1x+a_2x^2\\mid a_i\\in\\mathbb R\\}\\)</span> 的维数和一个基。</p>\n<p><span class=\"math-inline\">\\(1,x,x^2\\)</span> 线性无关（若 <span class=\"math-inline\">\\(a_0+a_1x+a_2x^2=0\\)</span> 对一切 <span class=\"math-inline\">\\(x\\)</span> 成立，则 <span class=\"math-inline\">\\(a_0=a_1=a_2=0\\)</span>），且任意二次以下多项式都是它们的线性组合。故维数为 <span class=\"math-inline\">\\(3\\)</span>，基为 <span class=\"math-inline\">\\(1,x,x^2\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>坐标与同构</h2>\n<h3 class=\"md-h3\">坐标</h3>\n<p>在 <span class=\"math-inline\">\\(V_n\\)</span> 中取定一个基 <span class=\"math-inline\">\\(\\alpha_1,\\alpha_2,\\dots,\\alpha_n\\)</span>，则任意 <span class=\"math-inline\">\\(\\alpha\\in V_n\\)</span> 可唯一地表示为</p>\n<div class=\"math-display\">$$\n\\alpha=x_1\\alpha_1+x_2\\alpha_2+\\cdots+x_n\\alpha_n,\n$$</div>\n<p>数组 <span class=\"math-inline\">\\((x_1,x_2,\\dots,x_n)^T\\)</span> 称为 <span class=\"math-inline\">\\(\\alpha\\)</span> 在该基下的<strong>坐标</strong>，记作 <span class=\"math-inline\">\\(\\alpha=(x_1,\\dots,x_n)^T\\)</span>（相对于该基）。坐标是唯一确定的。</p>\n<h3 class=\"md-h3\">同构</h3>\n<p>取定基后，映射</p>\n<div class=\"math-display\">$$\n\\alpha=\\sum_{i=1}^n x_i\\alpha_i\\longmapsto (x_1,\\dots,x_n)^T\\in\\mathbb R^n\n$$</div>\n<p>是 <span class=\"math-inline\">\\(V_n\\)</span> 到 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 的<strong>同构</strong>：一一对应且保持线性运算。因此任何 <span class=\"math-inline\">\\(n\\)</span> 维线性空间都与 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 同构（维数相等的有限维线性空间同构）。</p>\n<p>需要注意的是：同构只保持线性运算，<span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 中的内积、长度等概念不能直接搬到一般的线性空间上（除非额外定义）。</p>\n<h3 class=\"md-h3\">例题（求坐标）</h3>\n<p>在 <span class=\"math-inline\">\\(P_2[x]\\)</span> 中，取基 <span class=\"math-inline\">\\(\\alpha_1=1,\\alpha_2=x,\\alpha_3=x^2\\)</span>，求 <span class=\"math-inline\">\\(p(x)=2-3x+x^2\\)</span> 的坐标。</p>\n<p>由 <span class=\"math-inline\">\\(p(x)=2\\alpha_1-3\\alpha_2+\\alpha_3\\)</span>，坐标为 <span class=\"math-inline\">\\((2,-3,1)^T\\)</span>。</p>\n<p>若取另一组基 <span class=\"math-inline\">\\(\\beta_1=1,\\beta_2=1+x,\\beta_3=(1+x)^2\\)</span>，则把 <span class=\"math-inline\">\\(p\\)</span> 用 <span class=\"math-inline\">\\(\\beta\\)</span> 表示需要解线性方程组（见下节基变换与坐标变换）。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>维数是基中向量的个数，不是空间中向量的个数（<span class=\"math-inline\">\\(\\mathbb R^3\\)</span> 有无穷多个向量，但维数为 3）。</li><li>坐标依赖于基的选择；换基后坐标一般改变。</li><li><span class=\"math-inline\">\\(\\{0\\}\\)</span> 的维数是 <span class=\"math-inline\">\\(0\\)</span>，没有基；不要误以为零空间有零向量作基。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>基：线性无关且能表示空间中任意向量；维数 = 基中向量个数。</li><li>常见空间维数：<span class=\"math-inline\">\\(\\dim\\mathbb R^n=n\\)</span>，<span class=\"math-inline\">\\(\\dim M_{m\\times n}=mn\\)</span>，<span class=\"math-inline\">\\(\\dim P_n[x]=n+1\\)</span>，解空间维数 <span class=\"math-inline\">\\(n-R(A)\\)</span>。</li><li>坐标唯一；<span class=\"math-inline\">\\(V_n\\)</span> 与 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 同构。</li></ul>",
          "questions": [
            {
              "id": "ch06-s2-kp1-01",
              "chapter": 6,
              "section": 2,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "全体 $2\\times3$ 实矩阵构成的线性空间 $M_{2\\times3}(\\mathbb R)$ 的维数是（　）。",
              "options": [
                "$2$",
                "$3$",
                "$5$",
                "$6$"
              ],
              "answer": [
                3
              ],
              "explanation": "矩阵单位 $E_{ij}$（$i=1,2$，$j=1,2,3$）共 $2\\times3=6$ 个，线性无关且可表示任意 $2\\times3$ 矩阵，构成基，故维数为 $6$。"
            },
            {
              "id": "ch06-s2-kp1-02",
              "chapter": 6,
              "section": 2,
              "kp": 1,
              "type": "fill",
              "difficulty": 1,
              "stem": "多项式空间 $P_4[x]$（次数不超过 $4$ 的实系数多项式全体）的维数为 ____。",
              "answer": [
                "5"
              ],
              "explanation": "基为 $1,x,x^2,x^3,x^4$，共 $5$ 个向量，故维数为 $5$。"
            },
            {
              "id": "ch06-s2-kp1-03",
              "chapter": 6,
              "section": 2,
              "kp": 1,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $A$ 是 $m\\times n$ 矩阵，$R(A)=r$，则齐次线性方程组 $Ax=0$ 的解空间的维数是（　）。",
              "options": [
                "$n$",
                "$m-r$",
                "$n-r$",
                "$r$"
              ],
              "answer": [
                2
              ],
              "explanation": "解空间的一个基是基础解系，基础解系含 $n-r$ 个线性无关的解向量，故解空间维数为 $n-r$。"
            },
            {
              "id": "ch06-s2-kp2-01",
              "chapter": 6,
              "section": 2,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "在 $P_2[x]$ 中取基 $\\alpha_1=1,\\alpha_2=x,\\alpha_3=x^2$，则 $p(x)=2-3x+x^2$ 在该基下的坐标是（　）。",
              "options": [
                "$(2,-3,1)^T$",
                "$(1,-3,2)^T$",
                "$(2,3,1)^T$",
                "$(-3,2,1)^T$"
              ],
              "answer": [
                0
              ],
              "explanation": "$p(x)=2\\alpha_1-3\\alpha_2+\\alpha_3$，按基向量顺序读出系数，坐标为 $(2,-3,1)^T$。"
            },
            {
              "id": "ch06-s2-kp2-02",
              "chapter": 6,
              "section": 2,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "在 $P_1[x]$ 中取基 $\\beta_1=1,\\beta_2=1+x$，则 $p(x)=3+2x$ 在基 $\\beta_1,\\beta_2$ 下的第二个坐标（即 $\\beta_2$ 的系数）为 ____。",
              "answer": [
                "2"
              ],
              "explanation": "设 $3+2x=a\\cdot1+b(1+x)=(a+b)+bx$，比较系数得 $b=2$，$a=1$，故坐标为 $(1,2)^T$，第二个坐标为 $2$。"
            },
            {
              "id": "ch06-s2-kp2-03",
              "chapter": 6,
              "section": 2,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "关于 $n$ 维线性空间 $V_n$ 与 $\\mathbb R^n$ 的同构，下列说法正确的是（　）。",
              "options": [
                "在 $V_n$ 中取定一个基后，映射 $\\alpha=\\sum_{i=1}^n x_i\\alpha_i\\mapsto(x_1,\\dots,x_n)^T$ 是保持线性运算的一一对应",
                "同构一定保持向量的内积与长度",
                "$V_n$ 与 $\\mathbb R^n$ 同构必须先在 $V_n$ 中定义内积",
                "同构只要求两个空间维数不同但元素个数相同"
              ],
              "answer": [
                0
              ],
              "explanation": "取定基后，坐标映射是线性双射，即同构；同构只保持线性运算，一般线性空间没有内积概念；同构的有限维空间维数必须相等。"
            }
          ],
          "source": "content/ch06/s02.md"
        },
        {
          "id": "ch06-s3",
          "num": 3,
          "title": "基变换与坐标变换",
          "pages": "p.148–150",
          "hours": 1.5,
          "kps": [
            {
              "idx": 1,
              "title": "过渡矩阵与基变换",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "坐标变换公式",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">6.3 基变换与坐标变换</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解过渡矩阵与基变换公式</li><li>掌握坐标变换公式，并注意新旧坐标的对应方向</li><li>会求两组基之间的过渡矩阵并进行坐标换算</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>过渡矩阵与基变换</h2>\n<p>设 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span> 与 <span class=\"math-inline\">\\(\\beta_1,\\dots,\\beta_n\\)</span> 是 <span class=\"math-inline\">\\(n\\)</span> 维线性空间 <span class=\"math-inline\">\\(V_n\\)</span> 的两个基。把旧基记为行向量组 <span class=\"math-inline\">\\((\\alpha_1,\\dots,\\alpha_n)\\)</span>，新基表示为</p>\n<div class=\"math-display\">$$\n\\beta_j=p_{1j}\\alpha_1+p_{2j}\\alpha_2+\\cdots+p_{nj}\\alpha_n\\quad(j=1,\\dots,n),\n$$</div>\n<p>写成矩阵形式</p>\n<div class=\"math-display\">$$\n(\\beta_1,\\beta_2,\\dots,\\beta_n)=(\\alpha_1,\\alpha_2,\\dots,\\alpha_n)P,\n\\qquad P=(p_{ij})_{n\\times n}.\n$$</div>\n<p>称该式为<strong>基变换公式</strong>，矩阵 <span class=\"math-inline\">\\(P\\)</span> 称为由基 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span> 到基 <span class=\"math-inline\">\\(\\beta_1,\\dots,\\beta_n\\)</span> 的<strong>过渡矩阵</strong>。</p>\n<p>由 <span class=\"math-inline\">\\(\\beta_1,\\dots,\\beta_n\\)</span> 线性无关可知 <span class=\"math-inline\">\\(P\\)</span> 可逆。<span class=\"math-inline\">\\(P\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列就是 <span class=\"math-inline\">\\(\\beta_j\\)</span> 在旧基 <span class=\"math-inline\">\\(\\alpha\\)</span> 下的坐标列向量。因此求过渡矩阵的方法是：把新基向量逐个用旧基线性表示，将坐标列排成矩阵。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>在 <span class=\"math-inline\">\\(\\mathbb R^2\\)</span> 中，基 <span class=\"math-inline\">\\(\\alpha_1=(1,0)^T,\\alpha_2=(0,1)^T\\)</span>；新基 <span class=\"math-inline\">\\(\\beta_1=(1,1)^T,\\beta_2=(1,-1)^T\\)</span>。求过渡矩阵 <span class=\"math-inline\">\\(P\\)</span>。</p>\n<p>因为 <span class=\"math-inline\">\\(\\beta_1=1\\alpha_1+1\\alpha_2\\)</span>，<span class=\"math-inline\">\\(\\beta_2=1\\alpha_1-1\\alpha_2\\)</span>，所以</p>\n<div class=\"math-display\">$$\nP=\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix},\\qquad\n(\\beta_1,\\beta_2)=(\\alpha_1,\\alpha_2)P.\n$$</div>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>坐标变换公式</h2>\n<p>设向量 <span class=\"math-inline\">\\(\\alpha\\in V_n\\)</span> 在旧基 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span> 下的坐标为 <span class=\"math-inline\">\\(x=(x_1,\\dots,x_n)^T\\)</span>，在新基 <span class=\"math-inline\">\\(\\beta_1,\\dots,\\beta_n\\)</span> 下的坐标为 <span class=\"math-inline\">\\(y=(y_1,\\dots,y_n)^T\\)</span>。若</p>\n<div class=\"math-display\">$$\n(\\beta_1,\\dots,\\beta_n)=(\\alpha_1,\\dots,\\alpha_n)P,\n$$</div>\n<p>则</p>\n<div class=\"math-display\">$$\n\\alpha=(\\alpha_1,\\dots,\\alpha_n)x=(\\beta_1,\\dots,\\beta_n)y=(\\alpha_1,\\dots,\\alpha_n)Py.\n$$</div>\n<p>由旧基线性无关，得到<strong>坐标变换公式</strong></p>\n<div class=\"math-display\">$$\nx=Py,\\qquad\\text{即}\\qquad y=P^{-1}x.\n$$</div>\n<p>即：旧坐标 <span class=\"math-inline\">\\(=\\)</span> 过渡矩阵 <span class=\"math-inline\">\\(\\times\\)</span> 新坐标；新坐标 <span class=\"math-inline\">\\(=\\)</span> 过渡矩阵的逆 <span class=\"math-inline\">\\(\\times\\)</span> 旧坐标。</p>\n<blockquote><p>记忆技巧：基变换是“新基 = 旧基 × P”，坐标变换方向相反：“旧坐标 = P × 新坐标”。</p></blockquote>\n<h3 class=\"md-h3\">例题</h3>\n<p>在上面的 <span class=\"math-inline\">\\(\\mathbb R^2\\)</span> 例子中，向量 <span class=\"math-inline\">\\(\\alpha=(3,5)^T\\)</span>（标准基下坐标）求它在新基 <span class=\"math-inline\">\\(\\beta_1,\\beta_2\\)</span> 下的坐标 <span class=\"math-inline\">\\(y\\)</span>。</p>\n<div class=\"math-display\">$$\nP^{-1}=\\frac{1}{-2}\\begin{pmatrix}-1&amp;-1\\\\-1&amp;1\\end{pmatrix}\n=\\begin{pmatrix}\\frac12&amp;\\frac12\\\\\\frac12&amp;-\\frac12\\end{pmatrix},\n$$</div>\n<p>所以</p>\n<div class=\"math-display\">$$\ny=P^{-1}x=\\begin{pmatrix}\\frac12&amp;\\frac12\\\\\\frac12&amp;-\\frac12\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}\n=\\begin{pmatrix}4\\\\-1\\end{pmatrix}.\n$$</div>\n<p>验证：<span class=\"math-inline\">\\(4\\beta_1-\\beta_2=4(1,1)^T-(1,-1)^T=(3,5)^T\\)</span>。</p>\n<h3 class=\"md-h3\">一般方法</h3>\n<p>已知两组基在同一组“标准基”下的表示矩阵 <span class=\"math-inline\">\\(A,B\\)</span>（即 <span class=\"math-inline\">\\((\\alpha)=\\text{标准基}\\cdot A\\)</span>，<span class=\"math-inline\">\\((\\beta)=\\text{标准基}\\cdot B\\)</span>），则过渡矩阵 <span class=\"math-inline\">\\(P=A^{-1}B\\)</span>。可用初等行变换求 <span class=\"math-inline\">\\(P\\)</span>：对 <span class=\"math-inline\">\\((A\\mid B)\\)</span> 作行变换化为 <span class=\"math-inline\">\\((E\\mid A^{-1}B)\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>过渡矩阵的列是<strong>新基在旧基下的坐标</strong>，顺序和方向不能写反。</li><li>坐标变换公式中 <span class=\"math-inline\">\\(x=Py\\)</span> 与 <span class=\"math-inline\">\\(y=P^{-1}x\\)</span> 不要混用；注意“旧基到新基的过渡矩阵”。</li><li>只有基才谈过渡矩阵，且过渡矩阵一定可逆。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>基变换：<span class=\"math-inline\">\\((\\beta_1,\\dots,\\beta_n)=(\\alpha_1,\\dots,\\alpha_n)P\\)</span>，<span class=\"math-inline\">\\(P\\)</span> 为过渡矩阵。</li><li>坐标变换：旧坐标 <span class=\"math-inline\">\\(x=Py\\)</span>，新坐标 <span class=\"math-inline\">\\(y=P^{-1}x\\)</span>。</li><li>求 <span class=\"math-inline\">\\(P\\)</span>：把新基用旧基表示，坐标按列排；或用 <span class=\"math-inline\">\\(P=A^{-1}B\\)</span>。</li></ul>",
          "questions": [
            {
              "id": "ch06-s3-kp1-01",
              "chapter": 6,
              "section": 3,
              "kp": 1,
              "type": "single",
              "difficulty": 2,
              "stem": "在 $\\mathbb R^2$ 中取标准基 $\\alpha_1=(1,0)^T,\\alpha_2=(0,1)^T$，新基 $\\beta_1=(1,1)^T,\\beta_2=(1,-1)^T$，则由基 $\\alpha$ 到基 $\\beta$ 的过渡矩阵 $P$ 为（　）。",
              "options": [
                "$\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$",
                "$\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}$",
                "$\\begin{pmatrix}1&1\\\\-1&1\\end{pmatrix}$",
                "$\\begin{pmatrix}-1&1\\\\1&1\\end{pmatrix}$"
              ],
              "answer": [
                0
              ],
              "explanation": "$\\beta_1=1\\alpha_1+1\\alpha_2$，$\\beta_2=1\\alpha_1-1\\alpha_2$，把坐标按列排成矩阵，得 $P=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$。"
            },
            {
              "id": "ch06-s3-kp1-02",
              "chapter": 6,
              "section": 3,
              "kp": 1,
              "type": "fill",
              "difficulty": 2,
              "stem": "在 $\\mathbb R^3$ 的标准基 $e_1,e_2,e_3$ 下，取新基 $\\beta_1=e_1+e_2,\\ \\beta_2=e_2+e_3,\\ \\beta_3=e_3$，则由标准基到基 $\\beta$ 的过渡矩阵 $P$ 的行列式 $|P|=$ ____。",
              "answer": [
                "1"
              ],
              "explanation": "按列写出 $\\beta_1,\\beta_2,\\beta_3$ 的坐标：$P=\\begin{pmatrix}1&0&0\\\\1&1&0\\\\0&1&1\\end{pmatrix}$，$|P|=1$（下三角），且 $P$ 可逆，符合过渡矩阵的性质。"
            },
            {
              "id": "ch06-s3-kp1-03",
              "chapter": 6,
              "section": 3,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $P$ 是由基 $\\alpha_1,\\dots,\\alpha_n$ 到基 $\\beta_1,\\dots,\\beta_n$ 的过渡矩阵，则（　）。",
              "options": [
                "$P$ 一定可逆",
                "$P$ 一定是零矩阵",
                "$P$ 一定是对称矩阵",
                "$P$ 一定不可逆"
              ],
              "answer": [
                0
              ],
              "explanation": "两组基都线性无关，由 $(\\beta_1,\\dots,\\beta_n)=(\\alpha_1,\\dots,\\alpha_n)P$ 可推出 $P$ 可逆；$P$ 不一定对称。"
            },
            {
              "id": "ch06-s3-kp2-01",
              "chapter": 6,
              "section": 3,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "延续上题：$P=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$，向量 $\\alpha=(3,5)^T$（标准基下坐标），则 $\\alpha$ 在新基 $\\beta_1,\\beta_2$ 下的坐标为（　）。",
              "options": [
                "$(4,-1)^T$",
                "$(-1,4)^T$",
                "$(4,1)^T$",
                "$(1,4)^T$"
              ],
              "answer": [
                0
              ],
              "explanation": "$P^{-1}=\\frac12\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$，新坐标 $y=P^{-1}x=\\frac12\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}=(4,-1)^T$。验证：$4\\beta_1-\\beta_2=(3,5)^T$。"
            },
            {
              "id": "ch06-s3-kp2-02",
              "chapter": 6,
              "section": 3,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设基变换为 $(\\beta_1,\\dots,\\beta_n)=(\\alpha_1,\\dots,\\alpha_n)P$，向量在旧基 $\\alpha$ 下的坐标为 $x$，在新基 $\\beta$ 下的坐标为 $y$，则坐标变换公式为（　）。",
              "options": [
                "$x=Py$",
                "$y=Px$",
                "$x=P^{-1}y$",
                "$y=P^T x$"
              ],
              "answer": [
                0
              ],
              "explanation": "由 $\\alpha=(\\alpha_1,\\dots,\\alpha_n)x=(\\beta_1,\\dots,\\beta_n)y=(\\alpha_1,\\dots,\\alpha_n)Py$，得 $x=Py$，即旧坐标等于过渡矩阵乘新坐标，$y=P^{-1}x$。"
            },
            {
              "id": "ch06-s3-kp2-03",
              "chapter": 6,
              "section": 3,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "设旧基 $\\alpha_1,\\alpha_2$ 到新基 $\\beta_1,\\beta_2$ 的过渡矩阵 $P=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$，向量 $\\alpha$ 在旧基下坐标为 $(3,5)^T$，则它在新基下的第一个坐标 $y_1=$ ____。",
              "answer": [
                "4"
              ],
              "explanation": "$y=P^{-1}x=\\frac12\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}=(4,-1)^T$，故 $y_1=4$。"
            }
          ],
          "source": "content/ch06/s03.md"
        },
        {
          "id": "ch06-s4",
          "num": 4,
          "title": "线性变换",
          "pages": "p.150–153",
          "hours": 2,
          "kps": [
            {
              "idx": 1,
              "title": "线性变换的定义与性质",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "像空间与核",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">6.4 线性变换</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解线性映射与线性变换的定义及基本性质</li><li>会判断一个映射是否为线性变换</li><li>理解像空间、核以及线性变换的秩</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>线性变换的定义与性质</h2>\n<h3 class=\"md-h3\">定义</h3>\n<p>设 <span class=\"math-inline\">\\(V_n\\)</span> 与 <span class=\"math-inline\">\\(U_m\\)</span> 分别是 <span class=\"math-inline\">\\(n\\)</span> 维和 <span class=\"math-inline\">\\(m\\)</span> 维线性空间，<span class=\"math-inline\">\\(T\\)</span> 是从 <span class=\"math-inline\">\\(V_n\\)</span> 到 <span class=\"math-inline\">\\(U_m\\)</span> 的一个映射（对应规则）。如果对任意 <span class=\"math-inline\">\\(\\alpha,\\beta\\in V_n\\)</span>，<span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span>，都有</p>\n<div class=\"math-display\">$$\nT(\\alpha+\\beta)=T(\\alpha)+T(\\beta),\\qquad T(\\lambda\\alpha)=\\lambda T(\\alpha),\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(T\\)</span> 为从 <span class=\"math-inline\">\\(V_n\\)</span> 到 <span class=\"math-inline\">\\(U_m\\)</span> 的<strong>线性映射</strong>；当 <span class=\"math-inline\">\\(U_m=V_n\\)</span>（同一线性空间到自身）时，称 <span class=\"math-inline\">\\(T\\)</span> 为 <span class=\"math-inline\">\\(V_n\\)</span> 中的<strong>线性变换</strong>。</p>\n<p>合起来即：<span class=\"math-inline\">\\(T(k\\alpha+l\\beta)=kT(\\alpha)+lT(\\beta)\\)</span>。</p>\n<h3 class=\"md-h3\">基本性质</h3>\n<ul><li><span class=\"math-inline\">\\(T(0)=0\\)</span>，<span class=\"math-inline\">\\(T(-\\alpha)=-T(\\alpha)\\)</span>；</li><li>线性变换保持线性组合：<span class=\"math-inline\">\\(T(k_1\\alpha_1+\\cdots+k_r\\alpha_r)=k_1T(\\alpha_1)+\\cdots+k_rT(\\alpha_r)\\)</span>；</li><li>若 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_r\\)</span> 线性相关，则 <span class=\"math-inline\">\\(T(\\alpha_1),\\dots,T(\\alpha_r)\\)</span> 也线性相关（反之不一定）。</li></ul>\n<h3 class=\"md-h3\">典型例子</h3>\n<ul><li>恒等变换 <span class=\"math-inline\">\\(I(\\alpha)=\\alpha\\)</span>，零变换 <span class=\"math-inline\">\\(O(\\alpha)=0\\)</span>；</li><li>数乘变换 <span class=\"math-inline\">\\(T(\\alpha)=k\\alpha\\)</span>；</li><li><span class=\"math-inline\">\\(\\mathbb R^3\\)</span> 中把向量投影到 <span class=\"math-inline\">\\(xOy\\)</span> 平面的变换 <span class=\"math-inline\">\\(T(x,y,z)=(x,y,0)\\)</span>；</li><li>多项式空间中的微分变换 <span class=\"math-inline\">\\(D(p(x))=p'(x)\\)</span>；</li><li>注意：仿射平移 <span class=\"math-inline\">\\(T(x)=x+a\\ (a\\ne0)\\)</span> 不是线性变换，因为 <span class=\"math-inline\">\\(T(0)=a\\ne0\\)</span>。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(T:\\mathbb R^2\\to\\mathbb R^2\\)</span>，<span class=\"math-inline\">\\(T(x_1,x_2)=(x_1+x_2,\\ 2x_1)\\)</span> 是否为线性变换。</p>\n<p>任取 <span class=\"math-inline\">\\(x=(x_1,x_2),y=(y_1,y_2)\\)</span>，<span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span>： <span class=\"math-inline\">\\(T(x+y)=(x_1+y_1+x_2+y_2,\\ 2(x_1+y_1))=T(x)+T(y)\\)</span>； <span class=\"math-inline\">\\(T(\\lambda x)=(\\lambda x_1+\\lambda x_2,\\ 2\\lambda x_1)=\\lambda T(x)\\)</span>。 故 <span class=\"math-inline\">\\(T\\)</span> 是线性变换。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>像空间与核</h2>\n<p>设 <span class=\"math-inline\">\\(T\\)</span> 是线性空间 <span class=\"math-inline\">\\(V_n\\)</span> 中的线性变换。</p>\n<ul><li><strong>像空间</strong>：<span class=\"math-inline\">\\(T(V_n)=\\{T(\\alpha)\\mid\\alpha\\in V_n\\}\\)</span>，它是 <span class=\"math-inline\">\\(V_n\\)</span> 的子空间；</li><li><strong>核</strong>：<span class=\"math-inline\">\\(N_T=\\{\\alpha\\in V_n\\mid T(\\alpha)=0\\}\\)</span>，它也是 <span class=\"math-inline\">\\(V_n\\)</span> 的子空间；</li><li><strong>线性变换的秩</strong>：像空间的维数 <span class=\"math-inline\">\\(\\dim T(V_n)\\)</span> 称为 <span class=\"math-inline\">\\(T\\)</span> 的秩；</li><li><strong>零度</strong>：核的维数 <span class=\"math-inline\">\\(\\dim N_T\\)</span>。</li></ul>\n<p><strong>维数定理（秩-零化度定理）</strong>：对有限维线性空间 <span class=\"math-inline\">\\(V_n\\)</span> 上的线性变换 <span class=\"math-inline\">\\(T\\)</span>，</p>\n<div class=\"math-display\">$$\n\\dim T(V_n)+\\dim N_T=n.\n$$</div>\n<h3 class=\"md-h3\">例题</h3>\n<p>求投影变换 <span class=\"math-inline\">\\(T(x,y,z)=(x,y,0)\\)</span> 的像空间、核与秩。</p>\n<p>像空间是 <span class=\"math-inline\">\\(xOy\\)</span> 平面：<span class=\"math-inline\">\\(T(V)=\\{(x,y,0)\\mid x,y\\in\\mathbb R\\}\\)</span>，维数为 <span class=\"math-inline\">\\(2\\)</span>； 核满足 <span class=\"math-inline\">\\(T(x,y,z)=(0,0,0)\\)</span>，即 <span class=\"math-inline\">\\(x=0,y=0\\)</span>，<span class=\"math-inline\">\\(z\\)</span> 任意，所以 <span class=\"math-inline\">\\(N_T=\\{(0,0,z)\\mid z\\in\\mathbb R\\}\\)</span>，维数为 <span class=\"math-inline\">\\(1\\)</span>； 秩为 <span class=\"math-inline\">\\(2\\)</span>，且 <span class=\"math-inline\">\\(2+1=3\\)</span> 满足维数定理。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>判断线性变换要验证加法性与齐次性（或合二为一）；先检查 <span class=\"math-inline\">\\(T(0)=0\\)</span>，若 <span class=\"math-inline\">\\(T(0)\\ne0\\)</span> 一定不是线性变换。</li><li>像空间是所有像的集合（子空间），核是被映成零的向量集合（子空间），两者不要混淆。</li><li>线性变换的秩是像空间的维数，不是定义域的维数。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>线性变换：保持加法与数乘的映射；<span class=\"math-inline\">\\(T(0)=0\\)</span>。</li><li>像空间 <span class=\"math-inline\">\\(T(V)\\)</span> 与核 <span class=\"math-inline\">\\(N_T\\)</span> 都是子空间。</li><li>秩 = <span class=\"math-inline\">\\(\\dim T(V)\\)</span>；维数定理：<span class=\"math-inline\">\\(\\dim T(V)+\\dim N_T=\\dim V\\)</span>。</li></ul>",
          "questions": [
            {
              "id": "ch06-s4-kp1-01",
              "chapter": 6,
              "section": 4,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "下列映射中，不是 $\\mathbb R^2$ 上的线性变换的是（　）。",
              "options": [
                "$T(x,y)=(x+y,\\ 2x)$",
                "$T(x,y)=(x+1,\\ y)$",
                "$T(x,y)=(2x,\\ 0)$",
                "$T(x,y)=(y,\\ x)$"
              ],
              "answer": [
                1
              ],
              "explanation": "$T(x,y)=(x+1,y)$ 满足 $T(0,0)=(1,0)\\ne(0,0)$，不保持加法和数乘（是平移，不是线性变换）；其余三个都是线性变换。"
            },
            {
              "id": "ch06-s4-kp1-02",
              "chapter": 6,
              "section": 4,
              "kp": 1,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $T$ 是线性空间 $V$ 上的线性变换，则 $T(0)=$（　）。",
              "options": [
                "$0$",
                "$T(\\alpha)$",
                "$\\alpha$",
                "不确定"
              ],
              "answer": [
                0
              ],
              "explanation": "由 $T(0)=T(0\\cdot0)=0\\cdot T(0)=0$，线性变换一定把零向量映成零向量。"
            },
            {
              "id": "ch06-s4-kp1-03",
              "chapter": 6,
              "section": 4,
              "kp": 1,
              "type": "multi",
              "difficulty": 2,
              "stem": "下列映射中，是 $\\mathbb R^2$ 上线性变换的有（　）。",
              "options": [
                "$T(x,y)=(x+y,\\ x-y)$",
                "$T(x,y)=(xy,\\ 0)$",
                "$T(x,y)=(2x,\\ 3y)$",
                "$T(x,y)=(x^2,\\ y)$"
              ],
              "answer": [
                0,
                2
              ],
              "explanation": "第一个和第三个各分量都是 $x,y$ 的一次齐次式，满足加法与数乘；第二个和第四个是非线性的（$T(2x)=4T(x)$ 等），不是线性变换。"
            },
            {
              "id": "ch06-s4-kp2-01",
              "chapter": 6,
              "section": 4,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $T:\\mathbb R^3\\to\\mathbb R^3$ 为投影变换 $T(x,y,z)=(x,y,0)$，则 $T$ 的核 $N_T$ 为（　）。",
              "options": [
                "$\\{(0,0,z)^T\\mid z\\in\\mathbb R\\}$",
                "$\\{(x,y,0)^T\\mid x,y\\in\\mathbb R\\}$",
                "$\\{(t,t,0)^T\\mid t\\in\\mathbb R\\}$",
                "$\\{(0,0,0)^T\\}$"
              ],
              "answer": [
                0
              ],
              "explanation": "$T(x,y,z)=(x,y,0)=(0,0,0)$ 当且仅当 $x=0,y=0$，$z$ 任意，所以核为 $\\{(0,0,z)^T\\mid z\\in\\mathbb R\\}$。"
            },
            {
              "id": "ch06-s4-kp2-02",
              "chapter": 6,
              "section": 4,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $T:\\mathbb R^3\\to\\mathbb R^3$，$T(x,y,z)=(x+y,\\ y+z,\\ x+2y+z)$，则线性变换 $T$ 的秩为（　）。",
              "options": [
                "$0$",
                "$1$",
                "$2$",
                "$3$"
              ],
              "answer": [
                2
              ],
              "explanation": "令 $e_1=(1,0,0)^T,e_2=(0,1,0)^T,e_3=(0,0,1)^T$，则 $T(e_1)=(1,0,1)^T$，$T(e_2)=(1,1,2)^T$，$T(e_3)=(0,1,1)^T$。像空间由这三个向量生成，而 $T(e_2)=T(e_1)+T(e_3)$，且 $T(e_1),T(e_3)$ 线性无关，所以像空间的维数为 $2$，即 $T$ 的秩为 $2$。"
            },
            {
              "id": "ch06-s4-kp2-03",
              "chapter": 6,
              "section": 4,
              "kp": 2,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $T:\\mathbb R^3\\to\\mathbb R^3$，$T(x,y,z)=(x+y,\\ y+z,\\ x+2y+z)$，则 $\\dim N_T=$ ____。",
              "answer": [
                "1"
              ],
              "explanation": "$T(e_1)=(1,0,1)^T$，$T(e_2)=(1,1,2)^T$，$T(e_3)=(0,1,1)^T$，且 $T(e_2)=T(e_1)+T(e_3)$，$T(e_1),T(e_3)$ 线性无关，所以 $T$ 的秩为 $2$，即 $\\dim T(\\mathbb R^3)=2$。由维数定理 $\\dim T(V)+\\dim N_T=3$，得 $\\dim N_T=3-2=1$。（也可直接解 $T(x,y,z)=(0,0,0)$：由 $x+y=0$、$y+z=0$ 得 $x=-t,y=t,z=-t$，核为 $\\{t(-1,1,-1)^T\\mid t\\in\\mathbb R\\}$，维数为 $1$。）"
            }
          ],
          "source": "content/ch06/s04.md"
        },
        {
          "id": "ch06-s5",
          "num": 5,
          "title": "线性变换的矩阵表示式",
          "pages": "p.153–159",
          "hours": 2,
          "kps": [
            {
              "idx": 1,
              "title": "线性变换的矩阵",
              "anchor": "kp-1"
            },
            {
              "idx": 2,
              "title": "不同基下的矩阵（相似）",
              "anchor": "kp-2"
            }
          ],
          "html": "<h1 class=\"md-h1\">6.5 线性变换的矩阵表示式</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解线性变换在给定基下的矩阵表示</li><li>掌握不同基下矩阵的相似关系</li><li>会用矩阵求线性变换的像空间、核与秩</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>线性变换的矩阵</h2>\n<p>设 <span class=\"math-inline\">\\(T\\)</span> 是 <span class=\"math-inline\">\\(V_n\\)</span> 中的线性变换，在 <span class=\"math-inline\">\\(V_n\\)</span> 中取定一个基 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span>。把基向量经过 <span class=\"math-inline\">\\(T\\)</span> 后的像用这组基表示：</p>\n<div class=\"math-display\">$$\nT(\\alpha_j)=a_{1j}\\alpha_1+a_{2j}\\alpha_2+\\cdots+a_{nj}\\alpha_n\\quad(j=1,\\dots,n),\n$$</div>\n<p>则矩阵 <span class=\"math-inline\">\\(A=(a_{ij})\\)</span> 称为 <span class=\"math-inline\">\\(T\\)</span> 在基 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span> 下的<strong>矩阵表示式</strong>（或矩阵），记作</p>\n<div class=\"math-display\">$$\nT(\\alpha_1,\\dots,\\alpha_n)=(\\alpha_1,\\dots,\\alpha_n)A.\n$$</div>\n<p>对任意 <span class=\"math-inline\">\\(\\alpha=(\\alpha_1,\\dots,\\alpha_n)x\\)</span>，有</p>\n<div class=\"math-display\">$$\nT(\\alpha)=(\\alpha_1,\\dots,\\alpha_n)Ax,\n$$</div>\n<p>即 <span class=\"math-inline\">\\(T\\)</span> 把坐标为 <span class=\"math-inline\">\\(x\\)</span> 的向量映为坐标为 <span class=\"math-inline\">\\(Ax\\)</span> 的向量。</p>\n<p><strong>基本事实</strong>：取定基后，<span class=\"math-inline\">\\(V_n\\)</span> 上的线性变换与 <span class=\"math-inline\">\\(n\\)</span> 阶矩阵之间一一对应；线性变换的运算（加法、数乘、复合、逆）分别对应矩阵的加法、数乘、乘法、逆。特别地，<span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 中的线性变换 <span class=\"math-inline\">\\(T(x)=Ax\\)</span> 在标准基下的矩阵就是 <span class=\"math-inline\">\\(A\\)</span>。</p>\n<h3 class=\"md-h3\">求矩阵的步骤</h3>\n<ol><li>求 <span class=\"math-inline\">\\(T(\\alpha_1),\\dots,T(\\alpha_n)\\)</span>；</li><li>把每个 <span class=\"math-inline\">\\(T(\\alpha_j)\\)</span> 用基 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span> 线性表示，坐标列作为矩阵 <span class=\"math-inline\">\\(A\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列；</li><li>得到 <span class=\"math-inline\">\\(A\\)</span>。</li></ol>\n<h3 class=\"md-h3\">例题</h3>\n<p>在 <span class=\"math-inline\">\\(\\mathbb R^3\\)</span> 中取标准基 <span class=\"math-inline\">\\(e_1,e_2,e_3\\)</span>，投影变换 <span class=\"math-inline\">\\(T(x,y,z)=(x,y,0)\\)</span>。求 <span class=\"math-inline\">\\(T\\)</span> 在标准基下的矩阵。</p>\n<p><span class=\"math-inline\">\\(T(e_1)=e_1=(1,0,0)^T\\)</span>，<span class=\"math-inline\">\\(T(e_2)=e_2=(0,1,0)^T\\)</span>，<span class=\"math-inline\">\\(T(e_3)=0\\)</span>，故</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;1&amp;0\\\\0&amp;0&amp;0\\end{pmatrix}.\n$$</div>\n<p><span class=\"math-inline\">\\(T\\)</span> 的秩等于 <span class=\"math-inline\">\\(R(A)=2\\)</span>，核对应 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解空间 <span class=\"math-inline\">\\(\\operatorname{span}\\{e_3\\}\\)</span>。</p>\n<h3 class=\"md-h3\">例题（非标准基）</h3>\n<p>在 <span class=\"math-inline\">\\(P_1[x]\\)</span> 中取基 <span class=\"math-inline\">\\(\\alpha_1=1,\\alpha_2=x\\)</span>，微分变换 <span class=\"math-inline\">\\(D(p)=p'\\)</span>。求 <span class=\"math-inline\">\\(D\\)</span> 在该基下的矩阵。</p>\n<p><span class=\"math-inline\">\\(D(\\alpha_1)=0=0\\alpha_1+0\\alpha_2\\)</span>，<span class=\"math-inline\">\\(D(\\alpha_2)=1=1\\alpha_1+0\\alpha_2\\)</span>，所以</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}0&amp;1\\\\0&amp;0\\end{pmatrix}.\n$$</div>\n<p>任意 <span class=\"math-inline\">\\(p=a_0+a_1x\\)</span> 坐标 <span class=\"math-inline\">\\((a_0,a_1)^T\\)</span>，微分后坐标 <span class=\"math-inline\">\\(A(a_0,a_1)^T=(a_1,0)^T\\)</span>，即 <span class=\"math-inline\">\\(a_1\\)</span>，正确。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>不同基下的矩阵（相似）</h2>\n<p>设线性空间 <span class=\"math-inline\">\\(V_n\\)</span> 中有两组基 <span class=\"math-inline\">\\(\\alpha_1,\\dots,\\alpha_n\\)</span> 与 <span class=\"math-inline\">\\(\\beta_1,\\dots,\\beta_n\\)</span>，满足</p>\n<div class=\"math-display\">$$\n(\\beta_1,\\dots,\\beta_n)=(\\alpha_1,\\dots,\\alpha_n)P,\n$$</div>\n<p><span class=\"math-inline\">\\(T\\)</span> 在基 <span class=\"math-inline\">\\(\\alpha\\)</span> 下的矩阵为 <span class=\"math-inline\">\\(A\\)</span>，在基 <span class=\"math-inline\">\\(\\beta\\)</span> 下的矩阵为 <span class=\"math-inline\">\\(B\\)</span>，则</p>\n<div class=\"math-display\">$$\nB=P^{-1}AP.\n$$</div>\n<p>即：<strong>同一线性变换在不同基下的矩阵是相似的</strong>，且相似变换矩阵正是两组基之间的过渡矩阵。</p>\n<p>推导：由 <span class=\"math-inline\">\\(T(\\alpha)=\\alpha A\\)</span>，<span class=\"math-inline\">\\(T(\\beta)=\\beta B\\)</span>，又 <span class=\"math-inline\">\\(\\beta=\\alpha P\\)</span>：</p>\n<div class=\"math-display\">$$\n\\beta B=T(\\beta)=T(\\alpha P)=T(\\alpha)P=\\alpha AP=\\beta P^{-1}AP,\n$$</div>\n<p>比较得 <span class=\"math-inline\">\\(B=P^{-1}AP\\)</span>。</p>\n<p><strong>秩与核的矩阵求法</strong>：若 <span class=\"math-inline\">\\(T\\)</span> 在某基下的矩阵为 <span class=\"math-inline\">\\(A\\)</span>，则</p>\n<ul><li><span class=\"math-inline\">\\(T\\)</span> 的秩 <span class=\"math-inline\">\\(=R(A)\\)</span>；</li><li>核 <span class=\"math-inline\">\\(N_T\\)</span> 的坐标 = <span class=\"math-inline\">\\(Ax=0\\)</span> 的解空间（维数 <span class=\"math-inline\">\\(n-R(A)\\)</span>）；</li><li>像空间 <span class=\"math-inline\">\\(T(V_n)\\)</span> 的坐标空间 = 列空间 <span class=\"math-inline\">\\(\\{Ax\\mid x\\in\\mathbb R^n\\}\\)</span>。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(T\\)</span> 在基 <span class=\"math-inline\">\\(\\alpha_1,\\alpha_2\\)</span> 下的矩阵为 <span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}\\)</span>，新基 <span class=\"math-inline\">\\(\\beta_1=\\alpha_1+\\alpha_2\\)</span>，<span class=\"math-inline\">\\(\\beta_2=\\alpha_1-\\alpha_2\\)</span>。求 <span class=\"math-inline\">\\(T\\)</span> 在基 <span class=\"math-inline\">\\(\\beta\\)</span> 下的矩阵 <span class=\"math-inline\">\\(B\\)</span>。</p>\n<p>过渡矩阵 <span class=\"math-inline\">\\(P=\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(P^{-1}=\\frac12\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix}\\)</span>。计算</p>\n<div class=\"math-display\">$$\nB=P^{-1}AP=\\begin{pmatrix}3&amp;0\\\\0&amp;1\\end{pmatrix}.\n$$</div>\n<p>（因为 <span class=\"math-inline\">\\(\\beta_1,\\beta_2\\)</span> 恰为 <span class=\"math-inline\">\\(A\\)</span> 的特征向量，这正是一致对角化的情形。）</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>矩阵 <span class=\"math-inline\">\\(A\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列是 <span class=\"math-inline\">\\(T(\\alpha_j)\\)</span> 在<strong>同一组基</strong>下的坐标，不是 <span class=\"math-inline\">\\(T\\)</span> 在标准基下的坐标（除非标准基）。</li><li>不同基下矩阵相似关系是 <span class=\"math-inline\">\\(B=P^{-1}AP\\)</span>，其中 <span class=\"math-inline\">\\(P\\)</span> 是从旧基 <span class=\"math-inline\">\\(\\alpha\\)</span> 到新基 <span class=\"math-inline\">\\(\\beta\\)</span> 的过渡矩阵（<span class=\"math-inline\">\\((\\beta)=(\\alpha)P\\)</span>），方向不要写反。</li><li>核是解 <span class=\"math-inline\">\\(Ax=0\\)</span>（坐标解空间），像是列空间；秩都等于 <span class=\"math-inline\">\\(R(A)\\)</span>。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>取定基后线性变换 ↔ 矩阵 <span class=\"math-inline\">\\(A\\)</span>：<span class=\"math-inline\">\\(T(\\alpha)=\\alpha A\\)</span>，坐标变为 <span class=\"math-inline\">\\(Ax\\)</span>。</li><li>换基：<span class=\"math-inline\">\\(B=P^{-1}AP\\)</span>（相似）。</li><li>秩 <span class=\"math-inline\">\\(=R(A)\\)</span>；核 = <span class=\"math-inline\">\\(Ax=0\\)</span> 的解空间；像 = 列空间。</li></ul>",
          "questions": [
            {
              "id": "ch06-s5-kp1-01",
              "chapter": 6,
              "section": 5,
              "kp": 1,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $T:\\mathbb R^2\\to\\mathbb R^2$，$T(x,y)=(x+y,\\ 2x)$，则 $T$ 在标准基 $e_1,e_2$ 下的矩阵为（　）。",
              "options": [
                "$\\begin{pmatrix}1&1\\\\2&0\\end{pmatrix}$",
                "$\\begin{pmatrix}1&2\\\\1&0\\end{pmatrix}$",
                "$\\begin{pmatrix}1&0\\\\1&2\\end{pmatrix}$",
                "$\\begin{pmatrix}2&0\\\\1&1\\end{pmatrix}$"
              ],
              "answer": [
                0
              ],
              "explanation": "$T(e_1)=T(1,0)=(1,2)^T$，$T(e_2)=T(0,1)=(1,0)^T$，按列排得 $A=\\begin{pmatrix}1&1\\\\2&0\\end{pmatrix}$。"
            },
            {
              "id": "ch06-s5-kp1-02",
              "chapter": 6,
              "section": 5,
              "kp": 1,
              "type": "single",
              "difficulty": 2,
              "stem": "设 $T:\\mathbb R^3\\to\\mathbb R^3$ 为投影变换 $T(x,y,z)=(x,y,0)$，则在标准基下 $T$ 的矩阵 $A$ 的秩为（　）。",
              "options": [
                "$0$",
                "$1$",
                "$2$",
                "$3$"
              ],
              "answer": [
                2
              ],
              "explanation": "$T(e_1)=e_1,\\ T(e_2)=e_2,\\ T(e_3)=0$，故 $A=\\operatorname{diag}(1,1,0)$，$R(A)=2$，这也等于 $T$ 的秩。"
            },
            {
              "id": "ch06-s5-kp1-03",
              "chapter": 6,
              "section": 5,
              "kp": 1,
              "type": "fill",
              "difficulty": 2,
              "stem": "设 $T:\\mathbb R^2\\to\\mathbb R^2$，$T(x,y)=(y,x)$，则 $T$ 在标准基下的矩阵 $A$ 的所有元素之和 $a_{11}+a_{12}+a_{21}+a_{22}=$ ____。",
              "answer": [
                "2"
              ],
              "explanation": "$T(e_1)=(0,1)^T$，$T(e_2)=(1,0)^T$，所以 $A=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$，元素之和为 $2$。"
            },
            {
              "id": "ch06-s5-kp1-04",
              "chapter": 6,
              "section": 5,
              "kp": 1,
              "type": "single",
              "difficulty": 2,
              "stem": "设线性变换 $T$ 在基 $\\alpha_1,\\dots,\\alpha_n$ 下的矩阵为 $A$，向量 $\\alpha$ 在该基下的坐标为 $x$，则 $\\alpha\\in N_T$ 的充要条件是（　）。",
              "options": [
                "$Ax=0$",
                "$Ax=x$",
                "$xA=0$",
                "$A^T x=0$"
              ],
              "answer": [
                0
              ],
              "explanation": "$T(\\alpha)=(\\alpha_1,\\dots,\\alpha_n)Ax$，因此 $T(\\alpha)=0$ 当且仅当坐标 $Ax=0$。核的坐标空间就是齐次方程 $Ax=0$ 的解空间。"
            },
            {
              "id": "ch06-s5-kp2-01",
              "chapter": 6,
              "section": 5,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设线性变换 $T$ 在基 $\\alpha_1,\\alpha_2$ 下的矩阵为 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$，新基 $\\beta_1=\\alpha_1+\\alpha_2$，$\\beta_2=\\alpha_1-\\alpha_2$，则 $T$ 在基 $\\beta_1,\\beta_2$ 下的矩阵 $B$ 为（　）。",
              "options": [
                "$\\begin{pmatrix}3&0\\\\0&1\\end{pmatrix}$",
                "$\\begin{pmatrix}1&0\\\\0&3\\end{pmatrix}$",
                "$\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$",
                "$\\begin{pmatrix}3&0\\\\0&2\\end{pmatrix}$"
              ],
              "answer": [
                0
              ],
              "explanation": "过渡矩阵 $P=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$，$B=P^{-1}AP=\\operatorname{diag}(3,1)$。也可直接验证：由 $T\\alpha_1=2\\alpha_1+\\alpha_2$，$T\\alpha_2=\\alpha_1+2\\alpha_2$，得 $T\\beta_1=T\\alpha_1+T\\alpha_2=3\\alpha_1+3\\alpha_2=3\\beta_1$，$T\\beta_2=T\\alpha_1-T\\alpha_2=\\alpha_1-\\alpha_2=\\beta_2$，所以 $B=\\operatorname{diag}(3,1)$。"
            },
            {
              "id": "ch06-s5-kp2-02",
              "chapter": 6,
              "section": 5,
              "kp": 2,
              "type": "single",
              "difficulty": 2,
              "stem": "设基 $\\beta_1,\\dots,\\beta_n$ 与基 $\\alpha_1,\\dots,\\alpha_n$ 满足 $(\\beta_1,\\dots,\\beta_n)=(\\alpha_1,\\dots,\\alpha_n)P$，线性变换 $T$ 在基 $\\alpha$ 下的矩阵为 $A$，在基 $\\beta$ 下的矩阵为 $B$，则（　）。",
              "options": [
                "$B=P^{-1}AP$",
                "$B=PAP^{-1}$",
                "$B=P^TAP$",
                "$B=P^{-1}A^TP$"
              ],
              "answer": [
                0
              ],
              "explanation": "由 $T(\\beta)=\\beta B$ 及 $\\beta=\\alpha P$，得 $\\beta B=T(\\beta)=T(\\alpha P)=T(\\alpha)P=\\alpha AP=\\beta P^{-1}AP$，故 $B=P^{-1}AP$，即同一线性变换在不同基下的矩阵相似。"
            },
            {
              "id": "ch06-s5-kp2-03",
              "chapter": 6,
              "section": 5,
              "kp": 2,
              "type": "fill",
              "difficulty": 1,
              "stem": "设线性变换 $T$ 在两组基下的矩阵分别为 $A$ 与 $B$，若 $R(A)=2$，则 $R(B)=$ ____。",
              "answer": [
                "2"
              ],
              "explanation": "$A$ 与 $B$ 相似，相似矩阵有相同的秩，故 $R(B)=R(A)=2$。"
            }
          ],
          "source": "content/ch06/s05.md"
        }
      ]
    }
  ]
};
