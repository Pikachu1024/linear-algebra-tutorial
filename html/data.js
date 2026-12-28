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
          "html": "<h1 class=\"md-h1\">1.1 二阶与三阶行列式</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解二阶行列式如何由二元线性方程组的消元过程产生</li><li>掌握二阶、三阶行列式的计算（对角线法则）</li><li>知道对角线法则只适用于二阶与三阶行列式</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>二阶行列式与二元线性方程组</h2>\n<h3 class=\"md-h3\">定义</h3>\n<p><strong>二阶行列式</strong>由 <span class=\"math-inline\">\\(2\\times 2\\)</span> 个数表定义：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11} &amp; a_{12}\\\\\na_{21} &amp; a_{22}\n\\end{vmatrix}\n= a_{11}a_{22}-a_{12}a_{21}.\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(a_{ij}\\)</span> 的第一个下标表示行，第二个下标表示列。行列式的计算结果是一个数，不是数表。</p>\n<h3 class=\"md-h3\">从二元线性方程组看行列式</h3>\n<p>对二元线性方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\na_{11}x_1+a_{12}x_2=b_1,\\\\\na_{21}x_1+a_{22}x_2=b_2,\n\\end{cases}\n$$</div>\n<p>当系数行列式 <span class=\"math-inline\">\\(D=\\begin{vmatrix}a_{11}&amp;a_{12}\\\\a_{21}&amp;a_{22}\\end{vmatrix}\\ne 0\\)</span> 时，消元可得</p>\n<div class=\"math-display\">$$\nx_1=\\frac{D_1}{D},\\qquad x_2=\\frac{D_2}{D},\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(D_1\\)</span> 是把常数项替换第一列所得的行列式，<span class=\"math-inline\">\\(D_2\\)</span> 是把常数项替换第二列所得的行列式。这是克拉默法则的二元情形。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>解方程组 <span class=\"math-inline\">\\(\\begin{cases}2x+3y=8,\\\\ x-y=-1.\\end{cases}\\)</span></p>\n<p>先算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}2&amp;3\\\\1&amp;-1\\end{vmatrix}=-2-3=-5,\n$$</div>\n<div class=\"math-display\">$$\nD_1=\\begin{vmatrix}8&amp;3\\\\-1&amp;-1\\end{vmatrix}=-8+3=-5,\\qquad\nD_2=\\begin{vmatrix}2&amp;8\\\\1&amp;-1\\end{vmatrix}=-2-8=-10.\n$$</div>\n<p>所以 <span class=\"math-inline\">\\(x=D_1/D=1\\)</span>，<span class=\"math-inline\">\\(y=D_2/D=2\\)</span>。</p>\n<blockquote><p>易错：<span class=\"math-inline\">\\(D_1,D_2\\)</span> 是替换<strong>列</strong>，不是替换行；计算时保持 <span class=\"math-inline\">\\(a_{ij}\\)</span> 的行列位置不要弄反。</p></blockquote>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>三阶行列式与对角线法则</h2>\n<h3 class=\"md-h3\">定义与对角线法则</h3>\n<p>三阶行列式</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11}&amp;a_{12}&amp;a_{13}\\\\\na_{21}&amp;a_{22}&amp;a_{23}\\\\\na_{31}&amp;a_{32}&amp;a_{33}\n\\end{vmatrix}\n$$</div>\n<p>等于三条“主对角线方向”的乘积之和减去三条“副对角线方向”的乘积之和：</p>\n<div class=\"math-display\">$$\na_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}\n-a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}.\n$$</div>\n<p>记忆方式：从左上到右下的方向取正号，从右上到左下的方向取负号。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;2&amp;3\\\\4&amp;5&amp;6\\\\7&amp;8&amp;9\\end{vmatrix}.\n$$</div>\n<p>按对角线法则：</p>\n<div class=\"math-display\">$$\n\\begin{aligned}\n&amp;\\ 1\\cdot5\\cdot9+2\\cdot6\\cdot7+3\\cdot4\\cdot8\\\\\n&amp;-3\\cdot5\\cdot7-2\\cdot4\\cdot9-1\\cdot6\\cdot8\\\\\n=&amp;\\ 45+84+96-105-72-48=0.\n\\end{aligned}\n$$</div>\n<p>观察：这个行列式的三行成等差数列，即第 <span class=\"math-inline\">\\(1\\)</span> 行与第 <span class=\"math-inline\">\\(3\\)</span> 行之和等于第 <span class=\"math-inline\">\\(2\\)</span> 行的 <span class=\"math-inline\">\\(2\\)</span> 倍，所以行列式为 <span class=\"math-inline\">\\(0\\)</span>。后面学完行列式性质后，可以不用展开直接看出来。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>对角线法则<strong>只适用于二阶和三阶行列式</strong>，四阶及以上不能照搬。</li><li>三阶行列式共有 <span class=\"math-inline\">\\(6\\)</span> 项，每项是取自不同行、不同列的三个元素之积，符号三正三负。</li><li>行列式是一个数，矩阵是一个数表，注意区分记号。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>二阶行列式：<span class=\"math-inline\">\\(a_{11}a_{22}-a_{12}a_{21}\\)</span>。</li><li>三阶行列式：对角线法则（主对角线方向取正、副对角线方向取负）。</li><li>更高阶的行列式需要新工具：排列、逆序数与 <span class=\"math-inline\">\\(n\\)</span> 阶行列式的定义（下一节）。</li></ul>",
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
              "explanation": "按第二行展开：$3\\times(-1)^{2+2}\\begin{vmatrix}2&1\\\\1&2\\end{vmatrix}=3\\times(4-1)=9$。"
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
          "html": "<h1 class=\"md-h1\">1.2 全排列和对换</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解排列、逆序数、奇排列与偶排列</li><li>会计算排列的逆序数</li><li>理解对换改变排列的奇偶性这一结论，并知道它在 <span class=\"math-inline\">\\(n\\)</span> 阶行列式定义中的作用</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>排列与逆序数</h2>\n<h3 class=\"md-h3\">排列</h3>\n<p>把 <span class=\"math-inline\">\\(n\\)</span> 个不同的元素排成一列，叫做这 <span class=\"math-inline\">\\(n\\)</span> 个元素的一个<strong>全排列</strong>（简称排列），共有 <span class=\"math-inline\">\\(n!\\)</span> 个。 以自然顺序 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span> 为标准次序。在一个排列 <span class=\"math-inline\">\\(p_1p_2\\cdots p_n\\)</span> 中，若一个较大的数排在较小的数前面，就称这两个数构成一个<strong>逆序</strong>。 一个排列中所有逆序的总数叫做这个排列的<strong>逆序数</strong>，记作 <span class=\"math-inline\">\\(t(p_1p_2\\cdots p_n)\\)</span>。 逆序数为奇数的排列叫<strong>奇排列</strong>，逆序数为偶数的排列叫<strong>偶排列</strong>。</p>\n<h3 class=\"md-h3\">计算方法</h3>\n<p>对排列中的每个元素 <span class=\"math-inline\">\\(p_i\\)</span>，数一数在它<strong>前面</strong>且比它<strong>大</strong>的元素个数 <span class=\"math-inline\">\\(t_i\\)</span>，则</p>\n<div class=\"math-display\">$$\nt=t_1+t_2+\\cdots+t_n.\n$$</div>\n<h3 class=\"md-h3\">例题</h3>\n<p>求排列 <span class=\"math-inline\">\\(32514\\)</span> 的逆序数。</p>\n<ul><li><span class=\"math-inline\">\\(3\\)</span> 前面比它大的数：<span class=\"math-inline\">\\(0\\)</span> 个；</li><li><span class=\"math-inline\">\\(2\\)</span> 前面比它大的数：<span class=\"math-inline\">\\(3\\)</span>，<span class=\"math-inline\">\\(1\\)</span> 个；</li><li><span class=\"math-inline\">\\(5\\)</span> 前面比它大的数：<span class=\"math-inline\">\\(0\\)</span> 个；</li><li><span class=\"math-inline\">\\(1\\)</span> 前面比它大的数：<span class=\"math-inline\">\\(3,2,5\\)</span>，<span class=\"math-inline\">\\(3\\)</span> 个；</li><li><span class=\"math-inline\">\\(4\\)</span> 前面比它大的数：<span class=\"math-inline\">\\(5\\)</span>，<span class=\"math-inline\">\\(1\\)</span> 个。</li></ul>\n<p>所以 <span class=\"math-inline\">\\(t=0+1+0+3+1=5\\)</span>，这是奇排列。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>对换与奇偶性</h2>\n<h3 class=\"md-h3\">对换</h3>\n<p>在排列中，将任意两个元素的位置互换，其余元素不动，这种变换叫做<strong>对换</strong>。相邻两个元素的对换称为<strong>相邻对换</strong>。</p>\n<h3 class=\"md-h3\">定理与证明思路</h3>\n<p><strong>定理</strong>：一个排列中的任意两个元素对换，排列改变奇偶性。</p>\n<p>证明思路：</p>\n<ol><li>先证相邻对换：交换 <span class=\"math-inline\">\\(a,b\\)</span> 时，只有这两个元素之间的逆序关系发生变化，逆序数增加或减少 <span class=\"math-inline\">\\(1\\)</span>，所以奇偶性改变。</li><li>再证一般对换：把位置 <span class=\"math-inline\">\\(i\\)</span> 与位置 <span class=\"math-inline\">\\(j\\)</span>（<span class=\"math-inline\">\\(i&lt;j\\)</span>）的元素对换，可以分解为若干次相邻对换：先把左边的元素逐步向右移（<span class=\"math-inline\">\\(j-i\\)</span> 次），再把原来的右边元素向左移到位置 <span class=\"math-inline\">\\(i\\)</span>（<span class=\"math-inline\">\\(j-i-1\\)</span> 次），共 <span class=\"math-inline\">\\(2(j-i)-1\\)</span> 次，是奇数次，因此奇偶性改变。</li></ol>\n<p><strong>推论</strong>：</p>\n<ul><li>奇排列变成标准排列所需的对换次数为奇数；</li><li>偶排列变成标准排列所需的对换次数为偶数。</li></ul>\n<blockquote><p>作用：下一节定义 <span class=\"math-inline\">\\(n\\)</span> 阶行列式时，每一项的符号由列标排列的逆序数奇偶决定，即 <span class=\"math-inline\">\\((-1)^t\\)</span>。</p></blockquote>\n<h3 class=\"md-h3\">例题</h3>\n<p>排列 <span class=\"math-inline\">\\(2143\\)</span> 的逆序数为 <span class=\"math-inline\">\\(t(2143)=1+0+1+0=2\\)</span>，是偶排列。把它变成标准排列，可以作相邻对换 <span class=\"math-inline\">\\(2143\\to1243\\to1234\\)</span>，共 <span class=\"math-inline\">\\(2\\)</span> 次；任何对换方案的对换次数都与逆序数同奇偶，因此必为偶数次。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>逆序数只统计“前面的数比后面的数大”的数对，不要重复计数。</li><li>对换改变奇偶性是对任意两个元素交换而言的。</li><li>奇排列、偶排列是对整个排列而言，不是对某个元素而言。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>排列的逆序数 <span class=\"math-inline\">\\(t=\\sum t_i\\)</span>，其中 <span class=\"math-inline\">\\(t_i\\)</span> 是 <span class=\"math-inline\">\\(p_i\\)</span> 前面比它大的元素个数。</li><li>对换改变排列的奇偶性；相邻对换使逆序数变化 <span class=\"math-inline\">\\(1\\)</span>。</li></ul>",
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
          "html": "<h1 class=\"md-h1\">1.3 n 阶行列式的定义</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>掌握 <span class=\"math-inline\">\\(n\\)</span> 阶行列式的排列求和定义</li><li>会判断 <span class=\"math-inline\">\\(n\\)</span> 阶行列式展开式中某一项的符号</li><li>熟记对角、三角、副对角行列式的值</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>n 阶行列式的定义</h2>\n<h3 class=\"md-h3\">定义</h3>\n<p>设有 <span class=\"math-inline\">\\(n^2\\)</span> 个数排成 <span class=\"math-inline\">\\(n\\)</span> 行 <span class=\"math-inline\">\\(n\\)</span> 列的数表，定义</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11}&amp;a_{12}&amp;\\cdots&amp;a_{1n}\\\\\na_{21}&amp;a_{22}&amp;\\cdots&amp;a_{2n}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\na_{n1}&amp;a_{n2}&amp;\\cdots&amp;a_{nn}\n\\end{vmatrix}\n=\\sum_{p_1p_2\\cdots p_n}(-1)^{t(p_1p_2\\cdots p_n)}a_{1p_1}a_{2p_2}\\cdots a_{np_n},\n$$</div>\n<p>其中求和遍历 <span class=\"math-inline\">\\(1,2,\\dots,n\\)</span> 的所有排列 <span class=\"math-inline\">\\(p_1p_2\\cdots p_n\\)</span>，<span class=\"math-inline\">\\(t\\)</span> 是该排列的逆序数。</p>\n<p>也就是说：每一项从<strong>不同行、不同列</strong>各取一个元素相乘，共 <span class=\"math-inline\">\\(n!\\)</span> 项；项的符号由列标排列的奇偶性决定（偶排列取正，奇排列取负）。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(4\\)</span> 阶行列式中项 <span class=\"math-inline\">\\(a_{14}a_{23}a_{31}a_{42}\\)</span> 的符号。</p>\n<p>行标已经是自然顺序 <span class=\"math-inline\">\\(1,2,3,4\\)</span>，列标排列为 <span class=\"math-inline\">\\(4312\\)</span>。计算逆序数：<span class=\"math-inline\">\\(4\\)</span> 前面比它大的有 <span class=\"math-inline\">\\(0\\)</span> 个；<span class=\"math-inline\">\\(3\\)</span> 前面比它大的有 <span class=\"math-inline\">\\(4\\)</span>，<span class=\"math-inline\">\\(1\\)</span> 个；<span class=\"math-inline\">\\(1\\)</span> 前面比它大的有 <span class=\"math-inline\">\\(4,3\\)</span>，<span class=\"math-inline\">\\(2\\)</span> 个；<span class=\"math-inline\">\\(2\\)</span> 前面比它大的有 <span class=\"math-inline\">\\(4,3\\)</span>，<span class=\"math-inline\">\\(2\\)</span> 个。总逆序数</p>\n<div class=\"math-display\">$$\nt=0+1+2+2=5,\n$$</div>\n<p>是奇排列，所以该项取负号。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>特殊行列式</h2>\n<h3 class=\"md-h3\">对角与三角行列式</h3>\n<p>主对角线以外的元素全为 <span class=\"math-inline\">\\(0\\)</span> 的<strong>对角行列式</strong>：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n\\lambda_1&amp;&amp;&amp;\\\\\n&amp;\\lambda_2&amp;&amp;\\\\\n&amp;&amp;\\ddots&amp;\\\\\n&amp;&amp;&amp;\\lambda_n\n\\end{vmatrix}\n=\\lambda_1\\lambda_2\\cdots\\lambda_n.\n$$</div>\n<p>上三角、下三角行列式同样等于主对角线上元素的乘积：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\na_{11}&amp;a_{12}&amp;\\cdots&amp;a_{1n}\\\\\n0&amp;a_{22}&amp;\\cdots&amp;a_{2n}\\\\\n\\vdots&amp;\\vdots&amp;\\ddots&amp;\\vdots\\\\\n0&amp;0&amp;\\cdots&amp;a_{nn}\n\\end{vmatrix}\n=a_{11}a_{22}\\cdots a_{nn}.\n$$</div>\n<p>理由：展开式中若要得到非零项，每一行只能取主对角线上的那个非零元素，唯一可能非零的项是 <span class=\"math-inline\">\\(a_{11}a_{22}\\cdots a_{nn}\\)</span>，其列标排列为偶排列，符号为正。</p>\n<h3 class=\"md-h3\">副对角行列式</h3>\n<p>副对角线以外元素全为 <span class=\"math-inline\">\\(0\\)</span> 的行列式：</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}\n0&amp;\\cdots&amp;0&amp;a_{1n}\\\\\n0&amp;\\cdots&amp;a_{2,n-1}&amp;0\\\\\n\\vdots&amp;&amp;\\vdots&amp;\\vdots\\\\\na_{n1}&amp;0&amp;\\cdots&amp;0\n\\end{vmatrix}\n=(-1)^{\\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\\cdots a_{n1}.\n$$</div>\n<p>符号来自列标排列 <span class=\"math-inline\">\\(n,n-1,\\dots,1\\)</span> 的逆序数，该逆序数为 <span class=\"math-inline\">\\(\\frac{n(n-1)}{2}\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>副对角线上元素全为 <span class=\"math-inline\">\\(1\\)</span>、其余元素全为 <span class=\"math-inline\">\\(0\\)</span> 的 <span class=\"math-inline\">\\(4\\)</span> 阶副对角行列式的值是多少？</p>\n<p><span class=\"math-inline\">\\(n=4\\)</span> 时 <span class=\"math-inline\">\\(\\frac{n(n-1)}{2}=\\frac{4\\times3}{2}=6\\)</span> 为偶数，所以值为 <span class=\"math-inline\">\\((-1)^6\\cdot1=1\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li><span class=\"math-inline\">\\(n\\)</span> 阶行列式共有 <span class=\"math-inline\">\\(n!\\)</span> 项，不要只写对角线上的项。</li><li>副对角行列式不要漏掉符号因子 <span class=\"math-inline\">\\((-1)^{n(n-1)/2}\\)</span>。</li><li><span class=\"math-inline\">\\(n=1\\)</span> 时行列式就是一个数，定义仍然成立。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>定义式：<span class=\"math-inline\">\\(\\sum (-1)^t a_{1p_1}\\cdots a_{np_n}\\)</span>，符号由列标排列逆序数决定。</li><li>上（下）三角、对角行列式等于主对角线元素之积；副对角行列式等于 <span class=\"math-inline\">\\((-1)^{n(n-1)/2}\\)</span> 乘副对角线元素之积。</li></ul>",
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
          "html": "<h1 class=\"md-h1\">1.4 行列式的性质</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>掌握行列式的六条性质及其推论</li><li>会用行（列）变换把行列式化为上三角行列式</li><li>会判断行列式何时为零，避免常见计算错误</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>转置、对换与数乘</h2>\n<p>设 <span class=\"math-inline\">\\(D=\\det(a_{ij})\\)</span>，<span class=\"math-inline\">\\(D^T=\\det(a_{ji})\\)</span> 为转置行列式。</p>\n<ul><li><strong>性质1</strong>：<span class=\"math-inline\">\\(D=D^T\\)</span>。即行与列地位对称，对行成立的性质对列也成立。</li><li><strong>性质2</strong>：互换行列式的两行（列），行列式变号。记作 <span class=\"math-inline\">\\(r_i\\leftrightarrow r_j\\)</span>（或 <span class=\"math-inline\">\\(c_i\\leftrightarrow c_j\\)</span>）。</li><li>推论：有两行（列）完全相同的行列式为 <span class=\"math-inline\">\\(0\\)</span>。</li><li><strong>性质3</strong>：某一行（列）的所有元素都乘以 <span class=\"math-inline\">\\(k\\)</span>，等于用 <span class=\"math-inline\">\\(k\\)</span> 乘这个行列式。记作 <span class=\"math-inline\">\\(r_i\\times k\\)</span>。</li><li>推论：某一行（列）的公因子可以提到行列式记号外面。</li><li><strong>性质4</strong>：有两行（列）元素成比例的行列式为 <span class=\"math-inline\">\\(0\\)</span>。</li></ul>\n<p>注意：若整个 <span class=\"math-inline\">\\(n\\)</span> 阶矩阵 <span class=\"math-inline\">\\(A\\)</span> 乘以 <span class=\"math-inline\">\\(k\\)</span>，则 <span class=\"math-inline\">\\(\\det(kA)=k^n\\det A\\)</span>，而不是 <span class=\"math-inline\">\\(k\\det A\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(3\\)</span> 阶方阵且 <span class=\"math-inline\">\\(|A|=2\\)</span>，求 <span class=\"math-inline\">\\(|2A|\\)</span>。</p>\n<p><span class=\"math-inline\">\\(|2A|=2^3|A|=8\\times2=16\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>拆项与倍加</h2>\n<ul><li><strong>性质5</strong>：若行列式的某一行（列）的元素都是两数之和，例如第 <span class=\"math-inline\">\\(i\\)</span> 行为 <span class=\"math-inline\">\\(a_{i1}+b_{i1},\\dots,a_{in}+b_{in}\\)</span>，则行列式等于两个行列式之和：这两个行列式其余各行与原行列式相同，第 <span class=\"math-inline\">\\(i\\)</span> 行分别为 <span class=\"math-inline\">\\(a_{ij}\\)</span> 与 <span class=\"math-inline\">\\(b_{ij}\\)</span>。</li><li>注意：一次只能拆一行（列），不能把每一行同时拆开。</li><li><strong>性质6</strong>：把行列式某一行（列）的各元素乘以同一个数 <span class=\"math-inline\">\\(k\\)</span> 后加到另一行（列）对应的元素上，行列式的值不变。记作 <span class=\"math-inline\">\\(r_i+k r_j\\)</span>。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}1&amp;2&amp;3\\\\2&amp;4&amp;7\\\\0&amp;1&amp;1\\end{vmatrix}.\n$$</div>\n<p>作变换 <span class=\"math-inline\">\\(r_2-2r_1\\)</span>，第二行变为 <span class=\"math-inline\">\\((0,0,1)\\)</span>，所以</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}1&amp;2&amp;3\\\\0&amp;0&amp;1\\\\0&amp;1&amp;1\\end{vmatrix}.\n$$</div>\n<p>按第一列展开得</p>\n<div class=\"math-display\">$$\nD=1\\cdot\\begin{vmatrix}0&amp;1\\\\1&amp;1\\end{vmatrix}=-1.\n$$</div>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>化三角法与计算策略</h2>\n<h3 class=\"md-h3\">用性质化上三角</h3>\n<p>利用性质6把主对角线以下的元素化为 <span class=\"math-inline\">\\(0\\)</span>，再利用三角行列式的值等于主对角线元素之积。过程中注意：</p>\n<ul><li>交换两行要变号；</li><li>某行乘 <span class=\"math-inline\">\\(k\\)</span> 时，若要把 <span class=\"math-inline\">\\(k\\)</span> 提出行列式，先提出再继续；</li><li>倍加操作（<span class=\"math-inline\">\\(r_i+k r_j\\)</span>）<strong>不改变</strong>行列式的值，是最常用的操作。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}2&amp;1&amp;0\\\\1&amp;3&amp;1\\\\0&amp;1&amp;2\\end{vmatrix}.\n$$</div>\n<p>按第一行展开：</p>\n<div class=\"math-display\">$$\nD=2\\begin{vmatrix}3&amp;1\\\\1&amp;2\\end{vmatrix}-1\\begin{vmatrix}1&amp;1\\\\0&amp;2\\end{vmatrix}\n=2(6-1)-2=8.\n$$</div>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>互换两行要变号；倍加不变号。</li><li>这里用的是行列式的性质，不是矩阵的初等变换求秩，不要混用。</li><li>提取公因子只能从<strong>一行或一列</strong>提取；<span class=\"math-inline\">\\(\\det(kA)=k^n\\det A\\)</span>。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>性质 1–6：转置不变、互换变号、数乘提因子、成比例为零、拆项、倍加不变。</li><li>计算顺序：观察零元素或成比例 → 提公因子 → 倍加化零 → 化为上三角或展开降阶。</li></ul>",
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
              "stem": "设 $A$ 为 $3$ 阶矩阵，$|A|=2$，则 $|2A|=$ ____。",
              "answer": [
                "16"
              ],
              "explanation": "$|kA|=k^n|A|$，这里 $n=3$，故 $|2A|=2^3\\times2=16$。"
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
              "explanation": "按第一行展开：$2\\begin{vmatrix}3&1\\\\1&2\\end{vmatrix}-1\\begin{vmatrix}1&1\\\\0&2\\end{vmatrix}=2(6-1)-2=8$。"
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
          "html": "<h1 class=\"md-h1\">1.5 行列式按行（列）展开</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解余子式与代数余子式的定义及符号规律</li><li>掌握行列式按行（列）展开定理</li><li>会用范德蒙德行列式的结果</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>余子式与代数余子式</h2>\n<p>在 <span class=\"math-inline\">\\(n\\)</span> 阶行列式中，划去元素 <span class=\"math-inline\">\\(a_{ij}\\)</span> 所在的第 <span class=\"math-inline\">\\(i\\)</span> 行和第 <span class=\"math-inline\">\\(j\\)</span> 列，余下的 <span class=\"math-inline\">\\(n-1\\)</span> 阶行列式叫做 <span class=\"math-inline\">\\(a_{ij}\\)</span> 的<strong>余子式</strong>，记作 <span class=\"math-inline\">\\(M_{ij}\\)</span>。 称</p>\n<div class=\"math-display\">$$\nA_{ij}=(-1)^{i+j}M_{ij}\n$$</div>\n<p>为元素 <span class=\"math-inline\">\\(a_{ij}\\)</span> 的<strong>代数余子式</strong>。</p>\n<p>引理：若第 <span class=\"math-inline\">\\(i\\)</span> 行除 <span class=\"math-inline\">\\(a_{ij}\\)</span> 外其余元素全为零，则行列式等于 <span class=\"math-inline\">\\(a_{ij}A_{ij}\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>在 <span class=\"math-inline\">\\(4\\)</span> 阶行列式中，<span class=\"math-inline\">\\(a_{23}\\)</span> 的代数余子式 <span class=\"math-inline\">\\(A_{23}\\)</span> 的符号是什么？</p>\n<p><span class=\"math-inline\">\\(i+j=2+3=5\\)</span> 为奇数，所以 <span class=\"math-inline\">\\(A_{23}=(-1)^5M_{23}=-M_{23}\\)</span>，符号为负。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>展开定理与异行余子式</h2>\n<p><strong>定理（按行（列）展开）</strong>：行列式等于它的任一行（列）各元素与其对应的代数余子式乘积之和：</p>\n<div class=\"math-display\">$$\nD=a_{i1}A_{i1}+a_{i2}A_{i2}+\\cdots+a_{in}A_{in}\\quad(\\text{按第 }i\\text{ 行展开}),\n$$</div>\n<p>或</p>\n<div class=\"math-display\">$$\nD=a_{1j}A_{1j}+a_{2j}A_{2j}+\\cdots+a_{nj}A_{nj}\\quad(\\text{按第 }j\\text{ 列展开}).\n$$</div>\n<p><strong>推论</strong>：行列式某一行（列）的元素与另一行（列）对应元素的代数余子式乘积之和等于零，即当 <span class=\"math-inline\">\\(k\\ne i\\)</span> 时</p>\n<div class=\"math-display\">$$\na_{i1}A_{k1}+a_{i2}A_{k2}+\\cdots+a_{in}A_{kn}=0.\n$$</div>\n<h3 class=\"md-h3\">计算策略</h3>\n<ol><li>先用性质把某一行（列）除一个元素外全部化为 <span class=\"math-inline\">\\(0\\)</span>；</li><li>再按这一行（列）展开降阶；</li><li>重复直到化为低阶行列式计算。</li></ol>\n<h3 class=\"md-h3\">例题</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\nD=\\begin{vmatrix}3&amp;0&amp;0\\\\1&amp;2&amp;0\\\\4&amp;5&amp;6\\end{vmatrix}.\n$$</div>\n<p>按第一行展开：</p>\n<div class=\"math-display\">$$\nD=3\\cdot(-1)^{1+1}\\begin{vmatrix}2&amp;0\\\\5&amp;6\\end{vmatrix}=3\\times12=36.\n$$</div>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>范德蒙德行列式</h2>\n<p>形如</p>\n<div class=\"math-display\">$$\nV_n=\\begin{vmatrix}\n1&amp;1&amp;\\cdots&amp;1\\\\\nx_1&amp;x_2&amp;\\cdots&amp;x_n\\\\\nx_1^2&amp;x_2^2&amp;\\cdots&amp;x_n^2\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\nx_1^{n-1}&amp;x_2^{n-1}&amp;\\cdots&amp;x_n^{n-1}\n\\end{vmatrix}\n$$</div>\n<p>的行列式称为<strong>范德蒙德行列式</strong>，其值为</p>\n<div class=\"math-display\">$$\nV_n=\\prod_{1\\le j&lt;i\\le n}(x_i-x_j).\n$$</div>\n<p>特别地，<span class=\"math-inline\">\\(n=2\\)</span> 时 <span class=\"math-inline\">\\(V_2=x_2-x_1\\)</span>；<span class=\"math-inline\">\\(n=3\\)</span> 时 <span class=\"math-inline\">\\(V_3=(x_2-x_1)(x_3-x_1)(x_3-x_2)\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>计算</p>\n<div class=\"math-display\">$$\n\\begin{vmatrix}1&amp;1&amp;1\\\\1&amp;2&amp;4\\\\1&amp;4&amp;16\\end{vmatrix}.\n$$</div>\n<p>这是 <span class=\"math-inline\">\\(x_1=1,x_2=2,x_3=4\\)</span> 的 <span class=\"math-inline\">\\(3\\)</span> 阶范德蒙德行列式：</p>\n<div class=\"math-display\">$$\nV_3=(2-1)(4-1)(4-2)=1\\cdot3\\cdot2=6.\n$$</div>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>代数余子式不要漏掉符号 <span class=\"math-inline\">\\((-1)^{i+j}\\)</span>。</li><li>展开时元素与代数余子式要来自同一行（列）；异行（列）的乘积之和为 <span class=\"math-inline\">\\(0\\)</span>。</li><li>范德蒙德行列式的因式是 <span class=\"math-inline\">\\(i&gt;j\\)</span> 时的 <span class=\"math-inline\">\\((x_i-x_j)\\)</span>，符号不要写反。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li><span class=\"math-inline\">\\(A_{ij}=(-1)^{i+j}M_{ij}\\)</span>。</li><li>按行（列）展开：<span class=\"math-inline\">\\(D=\\sum_j a_{ij}A_{ij}\\)</span>；异行（列）余子式乘积之和为 <span class=\"math-inline\">\\(0\\)</span>。</li><li>范德蒙德行列式：<span class=\"math-inline\">\\(V_n=\\prod_{1\\le j&lt;i\\le n}(x_i-x_j)\\)</span>，有相等 <span class=\"math-inline\">\\(x_i\\)</span> 时值为 <span class=\"math-inline\">\\(0\\)</span>。</li></ul>",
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
          "html": "<h1 class=\"md-h1\">2.1 线性方程组和矩阵</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>会把线性方程组写成矩阵形式 <span class=\"math-inline\">\\(Ax=b\\)</span> 与增广矩阵 <span class=\"math-inline\">\\((A\\mid b)\\)</span></li><li>认识常见特殊矩阵</li><li>理解矩阵与线性映射 <span class=\"math-inline\">\\(y=Ax\\)</span> 的联系</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>线性方程组与矩阵</h2>\n<h3 class=\"md-h3\">线性方程组</h3>\n<p>一般的 <span class=\"math-inline\">\\(m\\)</span> 个方程、<span class=\"math-inline\">\\(n\\)</span> 个未知量的线性方程组为</p>\n<div class=\"math-display\">$$\n\\begin{cases}\na_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n=b_1,\\\\\na_{21}x_1+a_{22}x_2+\\cdots+a_{2n}x_n=b_2,\\\\\n\\qquad\\cdots\\cdots\\\\\na_{m1}x_1+a_{m2}x_2+\\cdots+a_{mn}x_n=b_m.\n\\end{cases}\n$$</div>\n<p>把系数排成 <span class=\"math-inline\">\\(m\\)</span> 行 <span class=\"math-inline\">\\(n\\)</span> 列的数表，得到<strong>系数矩阵</strong></p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}\na_{11}&amp;a_{12}&amp;\\cdots&amp;a_{1n}\\\\\na_{21}&amp;a_{22}&amp;\\cdots&amp;a_{2n}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\na_{m1}&amp;a_{m2}&amp;\\cdots&amp;a_{mn}\n\\end{pmatrix}_{m\\times n},\n$$</div>\n<p>未知量写成列矩阵 <span class=\"math-inline\">\\(x=(x_1,\\dots,x_n)^T\\)</span>，常数项写成 <span class=\"math-inline\">\\(b=(b_1,\\dots,b_m)^T\\)</span>，则方程组可以写成</p>\n<div class=\"math-display\">$$\nAx=b.\n$$</div>\n<p>把系数矩阵与常数项并排得到的 <span class=\"math-inline\">\\(m\\times(n+1)\\)</span> 矩阵</p>\n<div class=\"math-display\">$$\n(A\\mid b)=\\begin{pmatrix}\na_{11}&amp;\\cdots&amp;a_{1n}&amp;b_1\\\\\n\\vdots&amp;&amp;\\vdots&amp;\\vdots\\\\\na_{m1}&amp;\\cdots&amp;a_{mn}&amp;b_m\n\\end{pmatrix}\n$$</div>\n<p>称为<strong>增广矩阵</strong>。矩阵 <span class=\"math-inline\">\\(A\\)</span> 中 <span class=\"math-inline\">\\(a_{ij}\\)</span> 表示第 <span class=\"math-inline\">\\(i\\)</span> 行第 <span class=\"math-inline\">\\(j\\)</span> 列的元素；只有一行（列）的矩阵分别称为行矩阵（列矩阵）。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>把方程组 <span class=\"math-inline\">\\(\\begin{cases}2x_1+x_2-x_3=1,\\\\ x_1+3x_2+2x_3=4\\end{cases}\\)</span> 写成矩阵形式。</p>\n<p>系数矩阵 <span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;1&amp;-1\\\\1&amp;3&amp;2\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(x=\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(b=\\begin{pmatrix}1\\\\4\\end{pmatrix}\\)</span>，于是 <span class=\"math-inline\">\\(Ax=b\\)</span>；增广矩阵为 <span class=\"math-inline\">\\(\\left(\\begin{array}{ccc|c}2&amp;1&amp;-1&amp;1\\\\1&amp;3&amp;2&amp;4\\end{array}\\right)\\)</span>。</p>\n<h3 class=\"md-h3\">从矩阵到线性映射</h3>\n<p>对任意 <span class=\"math-inline\">\\(x\\in\\mathbb R^n\\)</span>，<span class=\"math-inline\">\\(Ax\\)</span> 是 <span class=\"math-inline\">\\(\\mathbb R^m\\)</span> 中的向量，因此 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵 <span class=\"math-inline\">\\(A\\)</span> 可以看作从 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 到 <span class=\"math-inline\">\\(\\mathbb R^m\\)</span> 的线性映射 <span class=\"math-inline\">\\(x\\mapsto Ax\\)</span>。方程 <span class=\"math-inline\">\\(Ax=b\\)</span> 的解，就是“在映射 <span class=\"math-inline\">\\(A\\)</span> 下原像为 <span class=\"math-inline\">\\(b\\)</span>”的那些 <span class=\"math-inline\">\\(x\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>几种特殊矩阵</h2>\n<ul><li><strong>零矩阵</strong> <span class=\"math-inline\">\\(O\\)</span>：所有元素都是 <span class=\"math-inline\">\\(0\\)</span> 的矩阵，不同型的零矩阵不相等。</li><li><strong><span class=\"math-inline\">\\(n\\)</span> 阶方阵</strong>：行数等于列数 <span class=\"math-inline\">\\(n\\)</span> 的矩阵，<span class=\"math-inline\">\\(A\\)</span> 的元素个数为 <span class=\"math-inline\">\\(n^2\\)</span>。</li><li><strong>对角矩阵</strong>：主对角线以外的元素全为 <span class=\"math-inline\">\\(0\\)</span> 的方阵，记作 <span class=\"math-inline\">\\(\\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n)\\)</span>。</li><li><strong>单位矩阵</strong> <span class=\"math-inline\">\\(E\\)</span>（或 <span class=\"math-inline\">\\(I\\)</span>）：主对角线元素全为 <span class=\"math-inline\">\\(1\\)</span>、其余全为 <span class=\"math-inline\">\\(0\\)</span> 的方阵；对同阶方阵有 <span class=\"math-inline\">\\(EA=AE=A\\)</span>。</li><li><strong>行矩阵 / 列矩阵</strong>：只有一行或只有一列的矩阵。</li><li><strong>上（下）三角矩阵</strong>：主对角线下方（上方）元素全为 <span class=\"math-inline\">\\(0\\)</span> 的方阵。</li></ul>\n<blockquote><p>注意：矩阵相等要求同型且对应位置元素全部相等；形如 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> 同型，才有后续的加、减运算。</p></blockquote>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 是 <span class=\"math-inline\">\\(3\\times4\\)</span> 矩阵，下列矩阵乘法中哪一个是合法的？ <span class=\"math-inline\">\\(E_3A\\)</span>、<span class=\"math-inline\">\\(AE_3\\)</span>、<span class=\"math-inline\">\\(AE_4\\)</span>。</p>\n<p><span class=\"math-inline\">\\(E_3A\\)</span>（<span class=\"math-inline\">\\(3\\times3\\)</span> 乘 <span class=\"math-inline\">\\(3\\times4\\)</span>）合法且等于 <span class=\"math-inline\">\\(A\\)</span>；<span class=\"math-inline\">\\(AE_4\\)</span>（<span class=\"math-inline\">\\(3\\times4\\)</span> 乘 <span class=\"math-inline\">\\(4\\times4\\)</span>）合法且等于 <span class=\"math-inline\">\\(A\\)</span>；<span class=\"math-inline\">\\(AE_3\\)</span> 内维不匹配，无意义。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>增广矩阵的列数是 <span class=\"math-inline\">\\(n+1\\)</span>，不是 <span class=\"math-inline\">\\(n\\)</span>。</li><li><span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵的“行数在前、列数在后”，不要与坐标 <span class=\"math-inline\">\\((x,y)\\)</span> 混淆。</li><li><span class=\"math-inline\">\\(Ax=b\\)</span> 中的 <span class=\"math-inline\">\\(x,b\\)</span> 都是列向量（列矩阵）；若写成行向量需要转置。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>线性方程组 ⇔ 矩阵方程 <span class=\"math-inline\">\\(Ax=b\\)</span> ⇔ 增广矩阵 <span class=\"math-inline\">\\((A\\mid b)\\)</span>。</li><li>常见特殊矩阵：零矩阵、方阵、对角矩阵、单位矩阵 <span class=\"math-inline\">\\(E\\)</span>、行（列）矩阵、三角矩阵。</li></ul>",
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
              "stem": "设 $Ax=b$ 中 $A$ 为 $2\\times3$ 矩阵，$b$ 为非零列向量，则 $b$ 的维数是 ____。",
              "answer": [
                "2"
              ],
              "explanation": "$A$ 是 $2\\times3$ 矩阵，$Ax$ 是 $2$ 维列向量，因此 $b$ 是 $2$ 维列向量。"
            },
            {
              "id": "ch02-s1-kp2-01",
              "chapter": 2,
              "section": 1,
              "kp": 2,
              "type": "single",
              "difficulty": 1,
              "stem": "设 $A$ 为 $3\\times4$ 矩阵，则下列运算中无意义的是（ ）。",
              "options": [
                "$E_3A$",
                "$AE_4$",
                "$AE_3$",
                "$E_3A+2A$"
              ],
              "answer": [
                2
              ],
              "explanation": "$E_3A$ 与 $AE_4$ 均有意义且都等于 $A$；$AE_3$ 要求 $4=3$ 才能相乘，不满足，故无意义。"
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
          "html": "<h1 class=\"md-h1\">2.2 矩阵的运算</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>熟练掌握矩阵加法、数乘、乘法与转置</li><li>理解矩阵乘法不满足交换律、消去律</li><li>掌握方阵行列式的乘法性质 <span class=\"math-inline\">\\(|AB|=|A||B|\\)</span></li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>加法与数乘</h2>\n<p>设 <span class=\"math-inline\">\\(A=(a_{ij}),B=(b_{ij})\\)</span> 都是 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵，<span class=\"math-inline\">\\(\\lambda\\)</span> 是数，定义</p>\n<div class=\"math-display\">$$\nA+B=(a_{ij}+b_{ij}),\\qquad \\lambda A=(\\lambda a_{ij}).\n$$</div>\n<p>只有<strong>同型矩阵</strong>才能相加；加法和数乘满足交换律、结合律、分配律。由于矩阵乘法中每个元素都被乘，若 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(n\\)</span> 阶方阵，则 <span class=\"math-inline\">\\(|\\lambda A|=\\lambda^n|A|\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2\\\\3&amp;4\\end{pmatrix}\\)</span>，则 <span class=\"math-inline\">\\(2A=\\begin{pmatrix}2&amp;4\\\\6&amp;8\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(|2A|=2^2|A|=4\\times(4-6)=-8\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>矩阵乘法</h2>\n<p>设 <span class=\"math-inline\">\\(A=(a_{ij})\\)</span> 为 <span class=\"math-inline\">\\(m\\times s\\)</span> 矩阵，<span class=\"math-inline\">\\(B=(b_{ij})\\)</span> 为 <span class=\"math-inline\">\\(s\\times n\\)</span> 矩阵，则乘积 <span class=\"math-inline\">\\(AB\\)</span> 是 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵，其第 <span class=\"math-inline\">\\(i\\)</span> 行第 <span class=\"math-inline\">\\(j\\)</span> 列元素为</p>\n<div class=\"math-display\">$$\n(AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\\cdots+a_{is}b_{sj}.\n$$</div>\n<p>记忆：左边取第 <span class=\"math-inline\">\\(i\\)</span> 行，右边取第 <span class=\"math-inline\">\\(j\\)</span> 列，对应相乘再求和。<span class=\"math-inline\">\\(AB\\)</span> 有定义当且仅当 <span class=\"math-inline\">\\(A\\)</span> 的列数等于 <span class=\"math-inline\">\\(B\\)</span> 的行数。</p>\n<p>运算律：</p>\n<ul><li>结合律：<span class=\"math-inline\">\\((AB)C=A(BC)\\)</span>；</li><li>分配律：<span class=\"math-inline\">\\(A(B+C)=AB+AC\\)</span>，<span class=\"math-inline\">\\((A+B)C=AC+BC\\)</span>；</li><li><span class=\"math-inline\">\\(E_m A=A\\)</span>，<span class=\"math-inline\">\\(AE_n=A\\)</span>（当乘积有定义时）。</li></ul>\n<p><strong>不成立</strong>的运算律（重点）：</p>\n<ul><li>一般 <span class=\"math-inline\">\\(AB\\ne BA\\)</span>（乘法不可交换）；</li><li><span class=\"math-inline\">\\(AB=O\\)</span> 不能推出 <span class=\"math-inline\">\\(A=O\\)</span> 或 <span class=\"math-inline\">\\(B=O\\)</span>；</li><li>一般不能由 <span class=\"math-inline\">\\(AB=AC\\)</span>、<span class=\"math-inline\">\\(A\\ne O\\)</span> 推出 <span class=\"math-inline\">\\(B=C\\)</span>（无消去律）。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2\\\\3&amp;4\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(B=\\begin{pmatrix}0&amp;1\\\\1&amp;0\\end{pmatrix}\\)</span>，则</p>\n<div class=\"math-display\">$$\nAB=\\begin{pmatrix}1\\cdot0+2\\cdot1&amp;1\\cdot1+2\\cdot0\\\\3\\cdot0+4\\cdot1&amp;3\\cdot1+4\\cdot0\\end{pmatrix}\n=\\begin{pmatrix}2&amp;1\\\\4&amp;3\\end{pmatrix},\n$$</div>\n<p>而</p>\n<div class=\"math-display\">$$\nBA=\\begin{pmatrix}0\\cdot1+1\\cdot3&amp;0\\cdot2+1\\cdot4\\\\1\\cdot1+0\\cdot3&amp;1\\cdot2+0\\cdot4\\end{pmatrix}\n=\\begin{pmatrix}3&amp;4\\\\1&amp;2\\end{pmatrix},\n$$</div>\n<p>可见 <span class=\"math-inline\">\\(AB\\ne BA\\)</span>。</p>\n<h3 class=\"md-h3\">矩阵乘法的两种视角</h3>\n<ul><li>元素视角：<span class=\"math-inline\">\\(c_{ij}=\\)</span> 左行与右列的内积。</li><li>列视角：<span class=\"math-inline\">\\(AB\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列等于 <span class=\"math-inline\">\\(A\\)</span> 乘以 <span class=\"math-inline\">\\(B\\)</span> 的第 <span class=\"math-inline\">\\(j\\)</span> 列；行视角类似。</li></ul>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>转置与方阵的行列式</h2>\n<p><strong>转置矩阵</strong> <span class=\"math-inline\">\\(A^T\\)</span>：把 <span class=\"math-inline\">\\(A\\)</span> 的行换成同序数的列得到的 <span class=\"math-inline\">\\(n\\times m\\)</span> 矩阵。基本性质：</p>\n<div class=\"math-display\">$$\n(A^T)^T=A,\\quad (A+B)^T=A^T+B^T,\\quad (\\lambda A)^T=\\lambda A^T,\\quad (AB)^T=B^TA^T.\n$$</div>\n<p>对方阵 <span class=\"math-inline\">\\(A,B\\)</span>：</p>\n<div class=\"math-display\">$$\n|A^T|=|A|,\\qquad |AB|=|A||B|,\\qquad |\\lambda A|=\\lambda^n|A|.\n$$</div>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(3\\)</span> 阶方阵，<span class=\"math-inline\">\\(|A|=2\\)</span>，求 <span class=\"math-inline\">\\(|A^T A|\\)</span>。</p>\n<p><span class=\"math-inline\">\\(|A^T A|=|A^T||A|=|A|^2=4\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li><span class=\"math-inline\">\\(AB\\)</span> 与 <span class=\"math-inline\">\\(BA\\)</span> 可能一个有意义另一个无意义，也可能都有意义但不相等。</li><li><span class=\"math-inline\">\\((AB)^T=B^TA^T\\)</span>，顺序要反过来。</li><li><span class=\"math-inline\">\\(AB=O\\)</span> 不能“约掉”<span class=\"math-inline\">\\(A\\)</span>；<span class=\"math-inline\">\\(|AB|=0\\)</span> 也不能推出 <span class=\"math-inline\">\\(A=O\\)</span> 或 <span class=\"math-inline\">\\(B=O\\)</span>。</li><li>数乘方阵的行列式是 <span class=\"math-inline\">\\(\\lambda^n\\)</span> 倍，不是 <span class=\"math-inline\">\\(\\lambda\\)</span> 倍。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>乘法：内维匹配；<span class=\"math-inline\">\\(c_{ij}=\\sum_k a_{ik}b_{kj}\\)</span>。</li><li>不交换、不消去、非零乘积可为零。</li><li>转置反序：<span class=\"math-inline\">\\((AB)^T=B^TA^T\\)</span>；行列式可乘：<span class=\"math-inline\">\\(|AB|=|A||B|\\)</span>。</li></ul>",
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
          "html": "<h1 class=\"md-h1\">2.3 逆矩阵</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解逆矩阵的定义与可逆的充要条件</li><li>会用伴随矩阵公式求逆矩阵</li><li>掌握逆矩阵的性质并会解矩阵方程</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>逆矩阵的定义与可逆条件</h2>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(n\\)</span> 阶方阵。若存在 <span class=\"math-inline\">\\(n\\)</span> 阶方阵 <span class=\"math-inline\">\\(B\\)</span>，使</p>\n<div class=\"math-display\">$$\nAB=BA=E,\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(A\\)</span> 是<strong>可逆矩阵</strong>，<span class=\"math-inline\">\\(B\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的<strong>逆矩阵</strong>，记作 <span class=\"math-inline\">\\(A^{-1}\\)</span>。逆矩阵若存在则唯一。</p>\n<p><strong>定理</strong>：<span class=\"math-inline\">\\(n\\)</span> 阶方阵 <span class=\"math-inline\">\\(A\\)</span> 可逆的充分必要条件是 <span class=\"math-inline\">\\(|A|\\ne 0\\)</span>；此时</p>\n<div class=\"math-display\">$$\nA^{-1}=\\frac{1}{|A|}A^*,\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(A^*\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的<strong>伴随矩阵</strong>，由 <span class=\"math-inline\">\\(|A|\\)</span> 的各元素的代数余子式转置排列而成：</p>\n<div class=\"math-display\">$$\nA^*=\\begin{pmatrix}\nA_{11}&amp;A_{21}&amp;\\cdots&amp;A_{n1}\\\\\nA_{12}&amp;A_{22}&amp;\\cdots&amp;A_{n2}\\\\\n\\vdots&amp;\\vdots&amp;&amp;\\vdots\\\\\nA_{1n}&amp;A_{2n}&amp;\\cdots&amp;A_{nn}\n\\end{pmatrix}.\n$$</div>\n<p>注意：<span class=\"math-inline\">\\(A^*\\)</span> 的 <span class=\"math-inline\">\\((i,j)\\)</span> 元是 <span class=\"math-inline\">\\(A_{ji}\\)</span>，下标要<strong>转置</strong>。</p>\n<h3 class=\"md-h3\">二阶矩阵的求逆公式</h3>\n<p>若 <span class=\"math-inline\">\\(A=\\begin{pmatrix}a&amp;b\\\\c&amp;d\\end{pmatrix}\\)</span> 且 <span class=\"math-inline\">\\(ad-bc\\ne0\\)</span>，则</p>\n<div class=\"math-display\">$$\nA^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&amp;-b\\\\-c&amp;a\\end{pmatrix}.\n$$</div>\n<p>口诀：主对角线交换、副对角线变号、除以行列式。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>求 <span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;1\\\\1&amp;1\\end{pmatrix}\\)</span> 的逆矩阵。</p>\n<p><span class=\"math-inline\">\\(|A|=2\\times1-1\\times1=1\\ne0\\)</span>，所以</p>\n<div class=\"math-display\">$$\nA^{-1}=\\frac{1}{1}\\begin{pmatrix}1&amp;-1\\\\-1&amp;2\\end{pmatrix}\n=\\begin{pmatrix}1&amp;-1\\\\-1&amp;2\\end{pmatrix}.\n$$</div>\n<p>验证：<span class=\"math-inline\">\\(AA^{-1}=\\begin{pmatrix}2\\cdot1+1\\cdot(-1)&amp;2\\cdot(-1)+1\\cdot2\\\\1\\cdot1+1\\cdot(-1)&amp;1\\cdot(-1)+1\\cdot2\\end{pmatrix}=E\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>逆矩阵的性质</h2>\n<p>设 <span class=\"math-inline\">\\(A,B\\)</span> 为同阶可逆矩阵，<span class=\"math-inline\">\\(\\lambda\\ne0\\)</span>，则</p>\n<ul><li><span class=\"math-inline\">\\((A^{-1})^{-1}=A\\)</span>；</li><li><span class=\"math-inline\">\\((\\lambda A)^{-1}=\\lambda^{-1}A^{-1}\\)</span>；</li><li><span class=\"math-inline\">\\((AB)^{-1}=B^{-1}A^{-1}\\)</span>（顺序反转）；</li><li><span class=\"math-inline\">\\((A^T)^{-1}=(A^{-1})^T\\)</span>；</li><li><span class=\"math-inline\">\\(|A^{-1}|=|A|^{-1}\\)</span>。</li></ul>\n<blockquote><p>注意：一般 <span class=\"math-inline\">\\((A+B)^{-1}\\ne A^{-1}+B^{-1}\\)</span>。</p></blockquote>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A,B\\)</span> 为 <span class=\"math-inline\">\\(3\\)</span> 阶可逆矩阵，<span class=\"math-inline\">\\(|A|=2\\)</span>，<span class=\"math-inline\">\\(|B|=-3\\)</span>，求 <span class=\"math-inline\">\\(|(AB)^{-1}|\\)</span>。</p>\n<p><span class=\"math-inline\">\\(|(AB)^{-1}|=|AB|^{-1}=(|A||B|)^{-1}=(-6)^{-1}=-\\frac16\\)</span>。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>解矩阵方程</h2>\n<p>若 <span class=\"math-inline\">\\(A\\)</span> 可逆：</p>\n<ul><li><span class=\"math-inline\">\\(AX=B\\Rightarrow X=A^{-1}B\\)</span>；</li><li><span class=\"math-inline\">\\(XA=B\\Rightarrow X=BA^{-1}\\)</span>；</li><li><span class=\"math-inline\">\\(AXB=C\\Rightarrow X=A^{-1}CB^{-1}\\)</span>。</li></ul>\n<p>关键是<strong>左乘</strong>还是<strong>右乘</strong>要与未知矩阵的位置匹配，矩阵乘法不能随意交换顺序。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(B=\\begin{pmatrix}2&amp;0\\\\1&amp;1\\end{pmatrix}\\)</span>，解 <span class=\"math-inline\">\\(AX=B\\)</span>。</p>\n<p><span class=\"math-inline\">\\(A^{-1}=\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix}\\)</span>，所以</p>\n<div class=\"math-display\">$$\nX=A^{-1}B=\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix}\\begin{pmatrix}2&amp;0\\\\1&amp;1\\end{pmatrix}\n=\\begin{pmatrix}0&amp;-2\\\\1&amp;1\\end{pmatrix}.\n$$</div>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>伴随矩阵的下标是转置的：第 <span class=\"math-inline\">\\(i\\)</span> 行第 <span class=\"math-inline\">\\(j\\)</span> 列是 <span class=\"math-inline\">\\(A_{ji}\\)</span>。</li><li>二阶求逆口诀：主对调、副变号、除以行列式；不要写成 <span class=\"math-inline\">\\(\\begin{pmatrix}d&amp;-c\\\\-b&amp;a\\end{pmatrix}\\)</span>。</li><li>解 <span class=\"math-inline\">\\(XA=B\\)</span> 时是 <span class=\"math-inline\">\\(X=BA^{-1}\\)</span>，不是 <span class=\"math-inline\">\\(A^{-1}B\\)</span>。</li><li><span class=\"math-inline\">\\(A\\)</span> 可逆 <span class=\"math-inline\">\\(\\iff |A|\\ne0\\)</span>；<span class=\"math-inline\">\\(|A|=0\\)</span> 时不可逆。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>可逆 <span class=\"math-inline\">\\(\\iff\\)</span> 行列式非零；<span class=\"math-inline\">\\(A^{-1}=A^*/|A|\\)</span>。</li><li>性质：乘积求逆反序；数乘求逆提倒数；行列式取倒数。</li><li>矩阵方程左乘左逆、右乘右逆。</li></ul>",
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
          "html": "<h1 class=\"md-h1\">2.4 克拉默法则</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>掌握克拉默法则的适用条件与结论</li><li>会判断齐次线性方程组何时只有零解</li><li>了解克拉默法则的局限</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>克拉默法则</h2>\n<p>设含有 <span class=\"math-inline\">\\(n\\)</span> 个未知量 <span class=\"math-inline\">\\(n\\)</span> 个方程的线性方程组</p>\n<div class=\"math-display\">$$\n\\begin{cases}\na_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n=b_1,\\\\\na_{21}x_1+a_{22}x_2+\\cdots+a_{2n}x_n=b_2,\\\\\n\\qquad\\cdots\\cdots\\\\\na_{n1}x_1+a_{n2}x_2+\\cdots+a_{nn}x_n=b_n.\n\\end{cases}\n$$</div>\n<p>记系数矩阵 <span class=\"math-inline\">\\(A\\)</span> 的行列式 <span class=\"math-inline\">\\(D=|A|\\)</span>。若 <span class=\"math-inline\">\\(D\\ne0\\)</span>，则方程组有唯一解</p>\n<div class=\"math-display\">$$\nx_1=\\frac{D_1}{D},\\quad x_2=\\frac{D_2}{D},\\quad\\dots,\\quad x_n=\\frac{D_n}{D},\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(D_j\\)</span> 是把系数行列式的第 <span class=\"math-inline\">\\(j\\)</span> 列换成常数项列 <span class=\"math-inline\">\\((b_1,\\dots,b_n)^T\\)</span> 后得到的行列式。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>解方程组 <span class=\"math-inline\">\\(\\begin{cases}x_1+x_2=3,\\\\ 2x_1-x_2=0.\\end{cases}\\)</span></p>\n<p><span class=\"math-inline\">\\(D=\\begin{vmatrix}1&amp;1\\\\2&amp;-1\\end{vmatrix}=-3\\)</span>，<span class=\"math-inline\">\\(D_1=\\begin{vmatrix}3&amp;1\\\\0&amp;-1\\end{vmatrix}=-3\\)</span>，<span class=\"math-inline\">\\(D_2=\\begin{vmatrix}1&amp;3\\\\2&amp;0\\end{vmatrix}=-6\\)</span>。 所以 <span class=\"math-inline\">\\(x_1=D_1/D=1\\)</span>，<span class=\"math-inline\">\\(x_2=D_2/D=2\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>齐次方程组的判定与克拉默法则的局限</h2>\n<h3 class=\"md-h3\">齐次线性方程组</h3>\n<p>对齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span>（<span class=\"math-inline\">\\(n\\)</span> 个未知量 <span class=\"math-inline\">\\(n\\)</span> 个方程）：</p>\n<ul><li><span class=\"math-inline\">\\(|A|\\ne0\\)</span> 时，只有零解 <span class=\"math-inline\">\\(x=0\\)</span>；</li><li><span class=\"math-inline\">\\(|A|=0\\)</span> 时，有非零解（且有无穷多个解）。</li></ul>\n<p>因此：<strong><span class=\"math-inline\">\\(n\\)</span> 元齐次线性方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 有非零解的充分必要条件是 <span class=\"math-inline\">\\(|A|=0\\)</span>。</strong></p>\n<h3 class=\"md-h3\">局限</h3>\n<ol><li>克拉默法则只适用于“方程个数 = 未知量个数”且“系数行列式非零”的方程组。</li><li>当 <span class=\"math-inline\">\\(D=0\\)</span> 时，非齐次方程组可能无解，也可能有无穷多解，克拉默法则不能直接判定。</li><li>计算 <span class=\"math-inline\">\\(n+1\\)</span> 个 <span class=\"math-inline\">\\(n\\)</span> 阶行列式代价很大，实际求解常用第三章的高斯消元法。</li></ol>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>判断齐次方程组有非零解用 <span class=\"math-inline\">\\(|A|=0\\)</span>，不要与 <span class=\"math-inline\">\\(|A|\\ne0\\)</span> 说反。</li><li><span class=\"math-inline\">\\(D_j\\)</span> 是替换第 <span class=\"math-inline\">\\(j\\)</span> <strong>列</strong>，不是第 <span class=\"math-inline\">\\(j\\)</span> 行。</li><li>克拉默法则给出的是唯一解公式，不是所有方程组的通解公式。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li><span class=\"math-inline\">\\(|A|\\ne0\\)</span>：<span class=\"math-inline\">\\(x_i=D_i/|A|\\)</span>。</li><li>齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 有非零解 <span class=\"math-inline\">\\(\\iff |A|=0\\)</span>。</li><li>局限：要求方阵且行列式非零；<span class=\"math-inline\">\\(D=0\\)</span> 时需另作讨论。</li></ul>",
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
              "stem": "$n$ 元齐次线性方程组 $Ax=0$ 有非零解的充分必要条件是（ ）。",
              "options": [
                "$|A|=0$",
                "$|A|\\ne0$",
                "$R(A)=n$",
                "$b=0$"
              ],
              "answer": [
                0
              ],
              "explanation": "齐次方程组 $Ax=0$ 有非零解 $\\iff |A|=0$；若 $|A|\\ne0$ 则只有零解。"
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
                "克拉默法则比高斯消元法计算量更小"
              ],
              "answer": [
                1
              ],
              "explanation": "当系数行列式 $D=0$ 时，非齐次方程组可能无解，也可能有无穷多解，需进一步用秩判断；克拉默法则只适用于方阵情形且计算量大。"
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
          "html": "<h1 class=\"md-h1\">2.5 矩阵分块法</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解矩阵分块的基本原则与分块运算规则</li><li>掌握分块对角矩阵的行列式与求逆</li><li>会用分块思想简化矩阵乘法与求逆</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>分块矩阵及其运算</h2>\n<p>用若干条横线和竖线把矩阵分割成若干个小矩阵，每个小矩阵称为原来的<strong>子块</strong>，以子块为元素的矩阵称为<strong>分块矩阵</strong>。分块后可以按普通矩阵的规则运算，但要求分块方式<strong>相容</strong>：</p>\n<ul><li>加法：两个矩阵的分块方式相同；</li><li>乘法：左矩阵的列分块与右矩阵的行分块一致；</li><li>数乘：每个子块都乘该数；</li><li>转置：<span class=\"math-inline\">\\(\\begin{pmatrix}A&amp;B\\\\C&amp;D\\end{pmatrix}^T=\\begin{pmatrix}A^T&amp;C^T\\\\B^T&amp;D^T\\end{pmatrix}\\)</span>，子块转置并交换块的位置。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2&amp;0\\\\0&amp;1&amp;0\\\\0&amp;0&amp;2\\end{pmatrix}\\)</span>，按前两行两列分块为 <span class=\"math-inline\">\\(\\begin{pmatrix}A_1&amp;O\\\\O&amp;A_2\\end{pmatrix}\\)</span>，其中 <span class=\"math-inline\">\\(A_1=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(A_2=(2)\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>分块对角矩阵与分块求逆</h2>\n<p>形如</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}\nA_1&amp;O&amp;\\cdots&amp;O\\\\\nO&amp;A_2&amp;\\cdots&amp;O\\\\\n\\vdots&amp;\\vdots&amp;\\ddots&amp;\\vdots\\\\\nO&amp;O&amp;\\cdots&amp;A_s\n\\end{pmatrix}\n=\\operatorname{diag}(A_1,A_2,\\dots,A_s)\n$$</div>\n<p>的矩阵称为<strong>分块对角矩阵</strong>。若 <span class=\"math-inline\">\\(A_i\\)</span> 都是方阵，则</p>\n<div class=\"math-display\">$$\n|A|=|A_1||A_2|\\cdots|A_s|.\n$$</div>\n<p>若每个 <span class=\"math-inline\">\\(A_i\\)</span> 可逆，则</p>\n<div class=\"math-display\">$$\nA^{-1}=\\operatorname{diag}(A_1^{-1},A_2^{-1},\\dots,A_s^{-1}).\n$$</div>\n<p>对分块对角矩阵的幂也有 <span class=\"math-inline\">\\((A_1\\oplus A_2)^k=\\operatorname{diag}(A_1^k,A_2^k)\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>设</p>\n<div class=\"math-display\">$$\nB=\\begin{pmatrix}\n1&amp;2&amp;0&amp;0\\\\\n0&amp;1&amp;0&amp;0\\\\\n0&amp;0&amp;2&amp;0\\\\\n0&amp;0&amp;0&amp;3\n\\end{pmatrix}\n=\\operatorname{diag}(B_1,B_2),\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(B_1=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix}\\)</span>，<span class=\"math-inline\">\\(B_2=\\begin{pmatrix}2&amp;0\\\\0&amp;3\\end{pmatrix}\\)</span>。 则 <span class=\"math-inline\">\\(|B|=|B_1||B_2|=1\\times6=6\\)</span>，且</p>\n<div class=\"math-display\">$$\nB^{-1}=\\operatorname{diag}\\left(\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix},\\begin{pmatrix}\\frac12&amp;0\\\\0&amp;\\frac13\\end{pmatrix}\\right).\n$$</div>\n<h3 class=\"md-h3\">分块三角矩阵（了解）</h3>\n<p>若 <span class=\"math-inline\">\\(M=\\begin{pmatrix}A&amp;B\\\\O&amp;C\\end{pmatrix}\\)</span>，其中 <span class=\"math-inline\">\\(A,C\\)</span> 为方阵，则 <span class=\"math-inline\">\\(|M|=|A||C|\\)</span>；当 <span class=\"math-inline\">\\(A,C\\)</span> 都可逆时，</p>\n<div class=\"math-display\">$$\nM^{-1}=\\begin{pmatrix}A^{-1}&amp;-A^{-1}BC^{-1}\\\\O&amp;C^{-1}\\end{pmatrix}.\n$$</div>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>分块矩阵转置时不要漏掉子块顺序的反转。</li><li>分块对角矩阵求逆要求每个对角块都可逆。</li><li>分块乘法必须保证分块相容，否则不能直接按块相乘。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>分块的原则：相容分块下可按普通矩阵运算。</li><li>分块对角：行列式为各块行列式之积，逆为各块之逆的对角排列。</li><li>分块三角：<span class=\"math-inline\">\\(|M|=|A||C|\\)</span>。</li></ul>",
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
              "id": "ch02-s5-kp1-02",
              "chapter": 2,
              "section": 5,
              "kp": 1,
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
              "explanation": "可通过按块消元（或展开）化为分块对角，得 $|M|=|A||C|$。"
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
          "html": "<h1 class=\"md-h1\">3.1 矩阵的初等变换</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>掌握三种初等行（列）变换以及矩阵等价</li><li>会把矩阵化为行阶梯形、行最简形和标准形</li><li>理解初等矩阵与初等变换的关系，会用初等行变换求逆矩阵</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>初等变换与矩阵等价</h2>\n<h3 class=\"md-h3\">三种初等变换</h3>\n<p>对矩阵的行（列）施行以下三种变换，称为<strong>初等行（列）变换</strong>：</p>\n<ol><li>对换两行（列）：<span class=\"math-inline\">\\(r_i\\leftrightarrow r_j\\)</span>；</li><li>用非零数 <span class=\"math-inline\">\\(k\\)</span> 乘某一行（列）的所有元素：<span class=\"math-inline\">\\(r_i\\times k\\)</span>（<span class=\"math-inline\">\\(k\\ne0\\)</span>）；</li><li>把某一行（列）的 <span class=\"math-inline\">\\(k\\)</span> 倍加到另一行（列）上：<span class=\"math-inline\">\\(r_i+k r_j\\)</span>。</li></ol>\n<p>注意：倍乘的数 <span class=\"math-inline\">\\(k\\)</span> 必须<strong>非零</strong>；第三种操作中某行不能加到它自己身上变成 <span class=\"math-inline\">\\(2r_i\\)</span> 这种无效形式（实际 <span class=\"math-inline\">\\(r_i+kr_i=(1+k)r_i\\)</span> 不是初等变换的标准定义）。</p>\n<h3 class=\"md-h3\">矩阵等价</h3>\n<p>如果矩阵 <span class=\"math-inline\">\\(A\\)</span> 经过有限次初等变换变成 <span class=\"math-inline\">\\(B\\)</span>，就称 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> <strong>等价</strong>，记作 <span class=\"math-inline\">\\(A\\sim B\\)</span>。等价满足：</p>\n<ul><li>反身性：<span class=\"math-inline\">\\(A\\sim A\\)</span>；</li><li>对称性：<span class=\"math-inline\">\\(A\\sim B\\Rightarrow B\\sim A\\)</span>（初等变换可逆）；</li><li>传递性：<span class=\"math-inline\">\\(A\\sim B,B\\sim C\\Rightarrow A\\sim C\\)</span>。</li></ul>\n<p><strong>定理</strong>：任意 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵 <span class=\"math-inline\">\\(A\\)</span> 都可以经过有限次初等变换化为标准形</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}E_r&amp;O\\\\O&amp;O\\end{pmatrix},\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(r\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的秩（下一节定义）。两个同型矩阵等价的充要条件是它们有相同的标准形（即秩相等）。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>用初等行变换把 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2&amp;3\\\\2&amp;4&amp;6\\\\0&amp;1&amp;1\\end{pmatrix}\\)</span> 化为行阶梯形。</p>\n<p><span class=\"math-inline\">\\(r_2-2r_1\\)</span>：<span class=\"math-inline\">\\(\\begin{pmatrix}1&amp;2&amp;3\\\\0&amp;0&amp;0\\\\0&amp;1&amp;1\\end{pmatrix}\\)</span>；再互换 <span class=\"math-inline\">\\(r_2,r_3\\)</span>：<span class=\"math-inline\">\\(\\begin{pmatrix}1&amp;2&amp;3\\\\0&amp;1&amp;1\\\\0&amp;0&amp;0\\end{pmatrix}\\)</span>，已是行阶梯形。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>行阶梯形、行最简形与标准形</h2>\n<ul><li><strong>行阶梯形矩阵</strong>：零行在有非零元素的行下面；每一非零行的首个非零元素（主元）的列标严格大于上一行主元的列标；主元下方的元素全为零。</li><li><strong>行最简形矩阵</strong>：是行阶梯形，且每个非零行的主元都是 <span class=\"math-inline\">\\(1\\)</span>，主元所在的列其余元素全为 <span class=\"math-inline\">\\(0\\)</span>。</li><li><strong>标准形</strong>：左上角为单位矩阵 <span class=\"math-inline\">\\(E_r\\)</span>，其余元素全为 <span class=\"math-inline\">\\(0\\)</span>（需要同时用行、列变换）。</li></ul>\n<p>任意矩阵可以通过<strong>初等行变换</strong>化为行阶梯形，并进一步化为行最简形；行最简形可以唯一确定（而化简过程与顺序无关）。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>将上例矩阵继续化为行最简形：</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}1&amp;2&amp;3\\\\0&amp;1&amp;1\\\\0&amp;0&amp;0\\end{pmatrix}\n\\xrightarrow{r_1-2r_2}\n\\begin{pmatrix}1&amp;0&amp;1\\\\0&amp;1&amp;1\\\\0&amp;0&amp;0\\end{pmatrix}.\n$$</div>\n<p>这就是行最简形：主元为 <span class=\"math-inline\">\\((1,1)\\)</span> 与 <span class=\"math-inline\">\\((2,2)\\)</span> 位置的两个 <span class=\"math-inline\">\\(1\\)</span>，所在列其余元素为零。</p>\n<h2 id=\"kp-3\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 3</span>初等矩阵与求逆（选学）</h2>\n<p>对单位矩阵 <span class=\"math-inline\">\\(E\\)</span> 施行一次初等变换得到的矩阵称为<strong>初等矩阵</strong>。初等矩阵都可逆，且其逆仍是同类型的初等矩阵。关键结论：</p>\n<ul><li>对矩阵 <span class=\"math-inline\">\\(A\\)</span> 施行一次初等<strong>行</strong>变换，相当于在 <span class=\"math-inline\">\\(A\\)</span> 的<strong>左边</strong>乘以相应的初等矩阵；</li><li>对矩阵 <span class=\"math-inline\">\\(A\\)</span> 施行一次初等<strong>列</strong>变换，相当于在 <span class=\"math-inline\">\\(A\\)</span> 的<strong>右边</strong>乘以相应的初等矩阵。</li></ul>\n<p><strong>求逆矩阵</strong>：构造分块矩阵 <span class=\"math-inline\">\\((A\\mid E)\\)</span>，对它只用初等行变换，当左边化为 <span class=\"math-inline\">\\(E\\)</span> 时，右边就是 <span class=\"math-inline\">\\(A^{-1}\\)</span>：</p>\n<div class=\"math-display\">$$\n(A\\mid E)\\xrightarrow{\\text{初等行变换}}(E\\mid A^{-1}).\n$$</div>\n<p>同理，若 <span class=\"math-inline\">\\(A\\)</span> 可逆，解 <span class=\"math-inline\">\\(AX=B\\)</span> 可对 <span class=\"math-inline\">\\((A\\mid B)\\)</span> 作初等行变换化为 <span class=\"math-inline\">\\((E\\mid A^{-1}B)\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>用初等行变换求 <span class=\"math-inline\">\\(A=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix}\\)</span> 的逆：</p>\n<div class=\"math-display\">$$\n\\left(\\begin{array}{cc|cc}1&amp;2&amp;1&amp;0\\\\0&amp;1&amp;0&amp;1\\end{array}\\right)\n\\xrightarrow{r_1-2r_2}\n\\left(\\begin{array}{cc|cc}1&amp;0&amp;1&amp;-2\\\\0&amp;1&amp;0&amp;1\\end{array}\\right),\n$$</div>\n<p>故 <span class=\"math-inline\">\\(A^{-1}=\\begin{pmatrix}1&amp;-2\\\\0&amp;1\\end{pmatrix}\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>用 <span class=\"math-inline\">\\((A\\mid E)\\to(E\\mid A^{-1})\\)</span> 求逆时，<strong>只能使用初等行变换</strong>，不能混用列变换。</li><li>倍乘操作中的 <span class=\"math-inline\">\\(k\\)</span> 必须非零；行阶梯形不要求主元为 <span class=\"math-inline\">\\(1\\)</span>，行最简形才要求。</li><li>矩阵等价允许行列变换都用，而解线性方程组只用行变换。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>初等变换：对换、非零数乘、倍加；矩阵等价 <span class=\"math-inline\">\\(\\sim\\)</span>。</li><li>行阶梯形 → 行最简形 → 标准形 <span class=\"math-inline\">\\(\\operatorname{diag}(E_r,O)\\)</span>。</li><li>初等矩阵：左乘对应行变换，右乘对应列变换；<span class=\"math-inline\">\\((A\\mid E)\\to(E\\mid A^{-1})\\)</span>。</li></ul>",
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
                "存在可逆矩阵 $P,Q$，使 $PAQ=B$",
                "$A=B$",
                "存在可逆矩阵 $P$，使 $AP=B$",
                "$A$ 与 $B$ 的迹相等"
              ],
              "answer": [
                0
              ],
              "explanation": "矩阵等价的定义是：存在可逆矩阵 $P,Q$，使 $PAQ=B$，等价于经有限次初等变换把 $A$ 变为 $B$。"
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
          "html": "<h1 class=\"md-h1\">4.1 向量组及其线性组合</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解 <span class=\"math-inline\">\\(n\\)</span> 维向量、向量组与线性组合</li><li>会把“线性表示”问题转化为矩阵方程与秩的判定</li><li>理解向量组等价及其秩的判定</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>n 维向量与线性表示</h2>\n<h3 class=\"md-h3\">向量与向量组</h3>\n<p><span class=\"math-inline\">\\(n\\)</span> 个有次序的数 <span class=\"math-inline\">\\(a_1,a_2,\\dots,a_n\\)</span> 所组成的数组称为 <strong><span class=\"math-inline\">\\(n\\)</span> 维向量</strong>，记作列向量 <span class=\"math-inline\">\\(a=(a_1,\\dots,a_n)^T\\)</span>（也可写为行向量）。若干个同维数的列向量（或同行数的行向量）组成的集合叫做<strong>向量组</strong>。</p>\n<h3 class=\"md-h3\">线性组合与线性表示</h3>\n<p>给定向量组 <span class=\"math-inline\">\\(A:a_1,a_2,\\dots,a_m\\)</span> 及向量 <span class=\"math-inline\">\\(b\\)</span>，若存在数 <span class=\"math-inline\">\\(k_1,\\dots,k_m\\)</span> 使</p>\n<div class=\"math-display\">$$\nb=k_1a_1+k_2a_2+\\cdots+k_ma_m,\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(b\\)</span> 是向量组 <span class=\"math-inline\">\\(A\\)</span> 的<strong>线性组合</strong>，也称 <span class=\"math-inline\">\\(b\\)</span> 能由向量组 <span class=\"math-inline\">\\(A\\)</span> <strong>线性表示</strong>。</p>\n<p>把向量按列排成矩阵 <span class=\"math-inline\">\\(A=(a_1,a_2,\\dots,a_m)\\)</span>，则上式等价于线性方程组</p>\n<div class=\"math-display\">$$\nAx=b,\\qquad x=(k_1,\\dots,k_m)^T.\n$$</div>\n<p><strong>定理1</strong>：向量 <span class=\"math-inline\">\\(b\\)</span> 能由向量组 <span class=\"math-inline\">\\(A\\)</span> 线性表示的充分必要条件是</p>\n<div class=\"math-display\">$$\nR(A)=R(A,b).\n$$</div>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(b=\\begin{pmatrix}3\\\\4\\end{pmatrix}\\)</span> 能否由 <span class=\"math-inline\">\\(a_1=\\begin{pmatrix}1\\\\2\\end{pmatrix},a_2=\\begin{pmatrix}1\\\\1\\end{pmatrix}\\)</span> 线性表示。</p>\n<p><span class=\"math-inline\">\\(R(A)=\\begin{vmatrix}1&amp;1\\\\2&amp;1\\end{vmatrix}=-1\\ne0\\)</span>，即 <span class=\"math-inline\">\\(R(A)=2\\)</span>；<span class=\"math-inline\">\\((A,b)\\)</span> 是 <span class=\"math-inline\">\\(2\\times3\\)</span> 矩阵，<span class=\"math-inline\">\\(R(A,b)=2\\)</span>，故 <span class=\"math-inline\">\\(R(A)=R(A,b)\\)</span>，可以线性表示。解 <span class=\"math-inline\">\\(Ax=b\\)</span> 得 <span class=\"math-inline\">\\(k_1=1,k_2=2\\)</span>，即 <span class=\"math-inline\">\\(b=a_1+2a_2\\)</span>。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>向量组等价与秩判定</h2>\n<h3 class=\"md-h3\">向量组的等价</h3>\n<p>设向量组 <span class=\"math-inline\">\\(A:a_1,\\dots,a_m\\)</span> 与 <span class=\"math-inline\">\\(B:b_1,\\dots,b_s\\)</span>。若 <span class=\"math-inline\">\\(B\\)</span> 中每个向量都能由 <span class=\"math-inline\">\\(A\\)</span> 线性表示，则称向量组 <span class=\"math-inline\">\\(B\\)</span> 能由向量组 <span class=\"math-inline\">\\(A\\)</span> 线性表示；若 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> 能互相线性表示，则称 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> <strong>等价</strong>。</p>\n<p><strong>定理2</strong>：向量组 <span class=\"math-inline\">\\(B\\)</span> 能由向量组 <span class=\"math-inline\">\\(A\\)</span> 线性表示的充分必要条件是</p>\n<div class=\"math-display\">$$\nR(A)=R(A,B),\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(R(A,B)\\)</span> 是把两组向量并在一起构成的矩阵的秩。</p>\n<p><strong>定理3</strong>：若向量组 <span class=\"math-inline\">\\(B\\)</span> 能由向量组 <span class=\"math-inline\">\\(A\\)</span> 线性表示，则 <span class=\"math-inline\">\\(R(B)\\le R(A)\\)</span>（秩越表示越小或不变）。</p>\n<h3 class=\"md-h3\">等价的两个判定</h3>\n<p>向量组 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> 等价 <span class=\"math-inline\">\\(\\iff\\)</span> 它们能互相线性表示 <span class=\"math-inline\">\\(\\iff\\)</span></p>\n<div class=\"math-display\">$$\nR(A)=R(B)=R(A,B).\n$$</div>\n<h3 class=\"md-h3\">例题</h3>\n<p>设 <span class=\"math-inline\">\\(A:a_1=(1,0)^T,a_2=(0,1)^T\\)</span>，<span class=\"math-inline\">\\(B:b_1=(1,1)^T,b_2=(1,-1)^T\\)</span>。显然 <span class=\"math-inline\">\\(A\\)</span> 中向量可由 <span class=\"math-inline\">\\(B\\)</span> 线性表示（<span class=\"math-inline\">\\(e_1=\\frac12(b_1+b_2)\\)</span>，<span class=\"math-inline\">\\(e_2=\\frac12(b_1-b_2)\\)</span>），<span class=\"math-inline\">\\(B\\)</span> 也可由 <span class=\"math-inline\">\\(A\\)</span> 线性表示，故两组等价，<span class=\"math-inline\">\\(R(A)=R(B)=R(A,B)=2\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>线性表示中的系数不要求非零，也不要求唯一。</li><li>定理1中 <span class=\"math-inline\">\\(A\\)</span> 是向量组构成的矩阵（列向量），<span class=\"math-inline\">\\(R(A)=R(A,b)\\)</span> 比较的是系数矩阵与增广矩阵的秩。</li><li>向量组等价不是“含有相同向量”，而是能互相线性表示。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li><span class=\"math-inline\">\\(b\\)</span> 可由 <span class=\"math-inline\">\\(A\\)</span> 线性表示 <span class=\"math-inline\">\\(\\iff R(A)=R(A,b)\\)</span>。</li><li><span class=\"math-inline\">\\(B\\)</span> 可由 <span class=\"math-inline\">\\(A\\)</span> 线性表示 <span class=\"math-inline\">\\(\\iff R(A)=R(A,B)\\)</span>，从而 <span class=\"math-inline\">\\(R(B)\\le R(A)\\)</span>。</li><li><span class=\"math-inline\">\\(A,B\\)</span> 等价 <span class=\"math-inline\">\\(\\iff R(A)=R(B)=R(A,B)\\)</span>。</li></ul>",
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
              "explanation": "显然 $b=2a_1+3a_2$；由于 $a_1,a_2$ 是 $\\mathbb R^2$ 的标准基，表示系数就是坐标 $(2,3)$。"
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
              "explanation": "两向量组等价的充要条件是 $R(A)=R(B)=R(A,B)$，或者它们能互相线性表示；仅 $R(A)=R(B)$ 不能保证两组互相表示（如 $\\mathbb R^2$ 中两个不同的基）。"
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
          "html": "<h1 class=\"md-h1\">4.3 向量组的秩</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解最大线性无关组与向量组的秩</li><li>掌握矩阵的秩与列（行）向量组的秩之间的关系</li><li>会求向量组的最大无关组并用它表示其余向量</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>最大无关组与向量组的秩</h2>\n<p>设向量组 <span class=\"math-inline\">\\(A:a_1,\\dots,a_m\\)</span>，若在 <span class=\"math-inline\">\\(A\\)</span> 中存在 <span class=\"math-inline\">\\(r\\)</span> 个向量 <span class=\"math-inline\">\\(a_{i_1},\\dots,a_{i_r}\\)</span> 满足：</p>\n<ol><li><span class=\"math-inline\">\\(a_{i_1},\\dots,a_{i_r}\\)</span> 线性无关；</li><li><span class=\"math-inline\">\\(A\\)</span> 中任一向量都能由它们线性表示；</li></ol>\n<p>则称这 <span class=\"math-inline\">\\(r\\)</span> 个向量是 <span class=\"math-inline\">\\(A\\)</span> 的一个<strong>最大线性无关组</strong>（最大无关组），<span class=\"math-inline\">\\(r\\)</span> 称为向量组 <span class=\"math-inline\">\\(A\\)</span> 的<strong>秩</strong>，记作 <span class=\"math-inline\">\\(R(A)\\)</span>（或 <span class=\"math-inline\">\\(R_A\\)</span>）。只含零向量的向量组没有最大无关组，规定秩为 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<p>要点：</p>\n<ul><li>最大无关组一般<strong>不唯一</strong>，但所含向量个数（秩）是唯一的；</li><li>若向量组线性无关，则它自身就是一个最大无关组，秩等于向量个数；</li><li>两个最大无关组彼此等价；等价向量组的秩相等；</li><li>由 <span class=\"math-inline\">\\(a_1,\\dots,a_m\\)</span> 生成的向量空间 <span class=\"math-inline\">\\(L\\)</span>，其基就是 <span class=\"math-inline\">\\(a_1,\\dots,a_m\\)</span> 的最大无关组，维数等于秩。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>向量组 <span class=\"math-inline\">\\(a_1=(1,0,0)^T\\)</span>，<span class=\"math-inline\">\\(a_2=(0,1,0)^T\\)</span>，<span class=\"math-inline\">\\(a_3=(1,1,0)^T\\)</span>。<span class=\"math-inline\">\\(a_1,a_2\\)</span> 线性无关，且 <span class=\"math-inline\">\\(a_3=a_1+a_2\\)</span>，所以 <span class=\"math-inline\">\\(\\{a_1,a_2\\}\\)</span> 是最大无关组，向量组的秩为 <span class=\"math-inline\">\\(2\\)</span>。<span class=\"math-inline\">\\(\\{a_1,a_3\\}\\)</span> 也是最大无关组。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>矩阵的秩与向量组的秩</h2>\n<p><strong>定理6</strong>：矩阵的秩等于它的列向量组的秩，也等于它的行向量组的秩。</p>\n<div class=\"math-display\">$$\nR(A)=R(\\text{列向量组})=R(\\text{行向量组}).\n$$</div>\n<p>因此：</p>\n<ul><li>矩阵的秩 <span class=\"math-inline\">\\(R(A)\\)</span> 与向量组记号 <span class=\"math-inline\">\\(R(A)\\)</span> 在语境中是一致的；</li><li>求列向量组的最大无关组，可以对矩阵 <span class=\"math-inline\">\\(A=(a_1,\\dots,a_m)\\)</span> 作初等<strong>行</strong>变换化为行阶梯形，<strong>主元所在的列标</strong>对应的原来的列向量就是一个最大无关组；</li><li>行简化阶梯形的非零行向量（或者直接利用行空间）可以取作行向量组的最大无关组；</li><li>初等行变换不改变列向量之间的线性关系，所以其余列向量用最大无关组表示的系数，可以从行最简形直接读出。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>求向量组 <span class=\"math-inline\">\\(a_1=(1,2,0)^T,a_2=(0,1,1)^T,a_3=(1,3,1)^T,a_4=(2,3,-1)^T\\)</span> 的最大无关组与秩，并把其余向量用最大无关组表示。</p>\n<p>把向量作为列构造矩阵，行变换化为行最简形：</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}1&amp;0&amp;1&amp;2\\\\2&amp;1&amp;3&amp;3\\\\0&amp;1&amp;1&amp;-1\\end{pmatrix}\n\\to\\cdots\\to\n\\begin{pmatrix}1&amp;0&amp;1&amp;2\\\\0&amp;1&amp;1&amp;-1\\\\0&amp;0&amp;0&amp;0\\end{pmatrix}.\n$$</div>\n<p>主元在第 <span class=\"math-inline\">\\(1,2\\)</span> 列，所以 <span class=\"math-inline\">\\(\\{a_1,a_2\\}\\)</span> 是一个最大无关组，秩为 <span class=\"math-inline\">\\(2\\)</span>；且</p>\n<div class=\"math-display\">$$\na_3=a_1+a_2,\\qquad a_4=2a_1-a_2.\n$$</div>\n<h3 class=\"md-h3\">秩的不等式（向量组形式）</h3>\n<p>若向量组 <span class=\"math-inline\">\\(B\\)</span> 能由 <span class=\"math-inline\">\\(A\\)</span> 线性表示，则 <span class=\"math-inline\">\\(R(B)\\le R(A)\\)</span>；等价向量组秩相等。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>最大无关组不唯一，但秩唯一；答案可以有不同的最大无关组。</li><li>求列向量组的最大无关组时，一定要取<strong>原矩阵</strong>中主元列对应的列向量，不能取行最简形中的列（行变换会改变列向量的分量）。</li><li>初等行变换不改变列向量间的线性关系，但会改变行空间中的具体向量组合形式；要求行向量组的最大无关组，可以在行阶梯形中取非零行（行空间未变）。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>向量组的秩 = 最大无关组中向量个数 = 矩阵的秩（列秩 = 行秩）。</li><li>行最简形的主元列指示原列向量组的一个最大无关组。</li><li>其余向量用最大无关组表示的系数可由行最简形读出。</li></ul>",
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
          "html": "<h1 class=\"md-h1\">4.4 线性方程组的解的结构</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解齐次线性方程组解的性质与基础解系</li><li>掌握非齐次方程组通解 = 特解 + 齐次通解</li><li>会求基础解系并写出方程组的通解</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>齐次解与基础解系</h2>\n<p>设 <span class=\"math-inline\">\\(A\\)</span> 为 <span class=\"math-inline\">\\(m\\times n\\)</span> 矩阵，齐次线性方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解集记作 <span class=\"math-inline\">\\(S\\)</span>。</p>\n<p><strong>性质</strong>：</p>\n<ol><li>若 <span class=\"math-inline\">\\(x=\\xi_1,x=\\xi_2\\)</span> 是 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解，则 <span class=\"math-inline\">\\(x=\\xi_1+\\xi_2\\)</span> 也是解；</li><li>若 <span class=\"math-inline\">\\(x=\\xi\\)</span> 是解，<span class=\"math-inline\">\\(k\\)</span> 为任意实数，则 <span class=\"math-inline\">\\(x=k\\xi\\)</span> 也是解。</li></ol>\n<p>即齐次方程组的解集对加法与数乘封闭，构成一个向量空间（<strong>解空间</strong>）。</p>\n<p><strong>基础解系</strong>：齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的一组解 <span class=\"math-inline\">\\(\\xi_1,\\dots,\\xi_r\\)</span>，若它们线性无关，且 <span class=\"math-inline\">\\(Ax=0\\)</span> 的任一解都可由它们线性表示，则称它们为 <span class=\"math-inline\">\\(Ax=0\\)</span> 的一个基础解系（即解空间的一个基）。</p>\n<p><strong>定理7</strong>：设 <span class=\"math-inline\">\\(R(A)=r\\)</span>，则 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解集 <span class=\"math-inline\">\\(S\\)</span> 的秩为 <span class=\"math-inline\">\\(n-r\\)</span>，即基础解系中恰有 <span class=\"math-inline\">\\(n-r\\)</span> 个向量。通解为</p>\n<div class=\"math-display\">$$\nx=c_1\\xi_1+c_2\\xi_2+\\cdots+c_{n-r}\\xi_{n-r},\\qquad c_i\\in\\mathbb R.\n$$</div>\n<h3 class=\"md-h3\">求基础解系的步骤</h3>\n<ol><li>对系数矩阵 <span class=\"math-inline\">\\(A\\)</span> 作初等行变换化为行最简形；</li><li>确定 <span class=\"math-inline\">\\(R(A)=r\\)</span>，主元列对应的未知量为基本变量，其余 <span class=\"math-inline\">\\(n-r\\)</span> 个为自由未知量；</li><li>将自由未知量分别取 <span class=\"math-inline\">\\((1,0,\\dots,0),(0,1,\\dots,0),\\dots\\)</span>（每次一个为 <span class=\"math-inline\">\\(1\\)</span>、其余为 <span class=\"math-inline\">\\(0\\)</span>），代入同解方程组求出基本变量；</li><li>得到 <span class=\"math-inline\">\\(n-r\\)</span> 个基础解向量，写出通解。</li></ol>\n<h3 class=\"md-h3\">例题</h3>\n<p>求齐次方程组 <span class=\"math-inline\">\\(\\begin{cases}x_1+x_2-x_3=0,\\\\ 2x_1+x_2+x_3=0\\end{cases}\\)</span> 的基础解系与通解。</p>\n<p>行最简形：</p>\n<div class=\"math-display\">$$\n\\begin{pmatrix}1&amp;1&amp;-1\\\\2&amp;1&amp;1\\end{pmatrix}\n\\to\\begin{pmatrix}1&amp;1&amp;-1\\\\0&amp;-1&amp;3\\end{pmatrix}\n\\to\\begin{pmatrix}1&amp;0&amp;2\\\\0&amp;1&amp;-3\\end{pmatrix}.\n$$</div>\n<p><span class=\"math-inline\">\\(R(A)=2\\)</span>，<span class=\"math-inline\">\\(n=3\\)</span>，基础解系含 <span class=\"math-inline\">\\(1\\)</span> 个向量。取自由未知量 <span class=\"math-inline\">\\(x_3=1\\)</span>，得 <span class=\"math-inline\">\\(x_1=-2,x_2=3\\)</span>，基础解系</p>\n<div class=\"math-display\">$$\n\\xi=\\begin{pmatrix}-2\\\\3\\\\1\\end{pmatrix},\\qquad \\text{通解 } x=c\\xi,\\ c\\in\\mathbb R.\n$$</div>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>非齐次解的结构</h2>\n<p>设非齐次方程组 <span class=\"math-inline\">\\(Ax=b\\)</span>。</p>\n<p><strong>性质</strong>：</p>\n<ol><li>若 <span class=\"math-inline\">\\(\\eta_1,\\eta_2\\)</span> 都是 <span class=\"math-inline\">\\(Ax=b\\)</span> 的解，则 <span class=\"math-inline\">\\(\\eta_1-\\eta_2\\)</span> 是对应齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解；</li><li>若 <span class=\"math-inline\">\\(\\eta\\)</span> 是 <span class=\"math-inline\">\\(Ax=b\\)</span> 的解，<span class=\"math-inline\">\\(\\xi\\)</span> 是 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解，则 <span class=\"math-inline\">\\(\\eta+\\xi\\)</span> 仍是 <span class=\"math-inline\">\\(Ax=b\\)</span> 的解。</li></ol>\n<p><strong>结构定理</strong>：若 <span class=\"math-inline\">\\(Ax=b\\)</span> 有解，则其通解为</p>\n<div class=\"math-display\">$$\nx=\\eta^*+c_1\\xi_1+\\cdots+c_{n-r}\\xi_{n-r},\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(\\eta^*\\)</span> 是 <span class=\"math-inline\">\\(Ax=b\\)</span> 的一个特解，<span class=\"math-inline\">\\(\\xi_1,\\dots,\\xi_{n-r}\\)</span> 是对应齐次方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的基础解系，<span class=\"math-inline\">\\(c_i\\)</span> 为任意常数。</p>\n<p>也就是说：<strong>非齐次通解 = 一个特解 + 齐次通解</strong>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>解非齐次方程组 <span class=\"math-inline\">\\(\\begin{cases}x_1+x_2-x_3=1,\\\\ 2x_1+x_2+x_3=4.\\end{cases}\\)</span></p>\n<p>增广矩阵行最简形：</p>\n<div class=\"math-display\">$$\n\\left(\\begin{array}{ccc|c}1&amp;1&amp;-1&amp;1\\\\2&amp;1&amp;1&amp;4\\end{array}\\right)\n\\to\\left(\\begin{array}{ccc|c}1&amp;0&amp;2&amp;3\\\\0&amp;1&amp;-3&amp;-2\\end{array}\\right).\n$$</div>\n<p>取 <span class=\"math-inline\">\\(x_3=0\\)</span> 得特解 <span class=\"math-inline\">\\(\\eta^*=(3,-2,0)^T\\)</span>；齐次部分由上面例题知基础解系 <span class=\"math-inline\">\\(\\xi=(-2,3,1)^T\\)</span>。通解</p>\n<div class=\"math-display\">$$\nx=\\begin{pmatrix}3\\\\-2\\\\0\\end{pmatrix}+c\\begin{pmatrix}-2\\\\3\\\\1\\end{pmatrix},\\qquad c\\in\\mathbb R.\n$$</div>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>基础解系中的向量个数是 <span class=\"math-inline\">\\(n-R(A)\\)</span>，不是 <span class=\"math-inline\">\\(R(A)\\)</span>，也不是 <span class=\"math-inline\">\\(m-R(A)\\)</span>。</li><li>求特解可令所有自由未知量为 <span class=\"math-inline\">\\(0\\)</span>（或方便计算的数值），只需满足非齐次方程。</li><li>解空间对加法、数乘封闭只对<strong>齐次</strong>方程组成立；非齐次解集不是向量空间（除非 <span class=\"math-inline\">\\(b=0\\)</span>）。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>齐次：解空间维数 <span class=\"math-inline\">\\(n-R(A)\\)</span>，基础解系有 <span class=\"math-inline\">\\(n-R(A)\\)</span> 个向量。</li><li>非齐次：通解 <span class=\"math-inline\">\\(= \\eta^* +\\)</span> 齐次通解。</li><li>通解含 <span class=\"math-inline\">\\(n-R(A)\\)</span> 个任意常数；有解时才有通解。</li></ul>",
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
              "explanation": "定理7：$Ax=0$ 的解集秩为 $n-r$，基础解系含 $n-r$ 个向量。"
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
          "html": "<h1 class=\"md-h1\">5.5 二次型及其标准形</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解二次型的矩阵表示与矩阵合同</li><li>会用正交变换把二次型化为标准形</li><li>理解惯性指数与规范形</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>二次型及其矩阵、合同</h2>\n<h3 class=\"md-h3\">二次型与矩阵表示</h3>\n<p>含有 <span class=\"math-inline\">\\(n\\)</span> 个变量 <span class=\"math-inline\">\\(x_1,\\dots,x_n\\)</span> 的二次齐次多项式</p>\n<div class=\"math-display\">$$\nf(x_1,\\dots,x_n)=\\sum_{i=1}^n a_{ii}x_i^2+\\sum_{i&lt;j}2a_{ij}x_ix_j\n$$</div>\n<p>称为<strong>二次型</strong>。令 <span class=\"math-inline\">\\(A=(a_{ij})\\)</span> 为对称矩阵（<span class=\"math-inline\">\\(a_{ij}=a_{ji}\\)</span>），则</p>\n<div class=\"math-display\">$$\nf(x)=x^TAx.\n$$</div>\n<p>因此二次型与实对称矩阵 <span class=\"math-inline\">\\(A\\)</span> 一一对应；矩阵 <span class=\"math-inline\">\\(A\\)</span> 的秩称为二次型的秩。写矩阵时，平方项系数放对角元，交叉项 <span class=\"math-inline\">\\(x_ix_j\\)</span> 的系数<strong>平分</strong>给 <span class=\"math-inline\">\\(a_{ij}\\)</span> 和 <span class=\"math-inline\">\\(a_{ji}\\)</span>。</p>\n<h3 class=\"md-h3\">矩阵合同</h3>\n<p>若存在可逆矩阵 <span class=\"math-inline\">\\(C\\)</span>，使</p>\n<div class=\"math-display\">$$\nB=C^TAC,\n$$</div>\n<p>则称 <span class=\"math-inline\">\\(A\\)</span> 与 <span class=\"math-inline\">\\(B\\)</span> <strong>合同</strong>。对二次型作可逆线性变换 <span class=\"math-inline\">\\(x=Cy\\)</span>，则</p>\n<div class=\"math-display\">$$\nf=x^TAx=y^T(C^TAC)y=y^TBy,\n$$</div>\n<p>即新二次型的矩阵为 <span class=\"math-inline\">\\(C^TAC\\)</span>。合同关系具有反身性、对称性、传递性，且合同矩阵的秩相同。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>写出二次型 <span class=\"math-inline\">\\(f(x)=2x_1^2+3x_2^2-x_3^2+4x_1x_2-2x_1x_3\\)</span> 的矩阵。</p>\n<p>对角元为平方项系数 <span class=\"math-inline\">\\(2,3,-1\\)</span>；<span class=\"math-inline\">\\(a_{12}=a_{21}=\\frac42=2\\)</span>，<span class=\"math-inline\">\\(a_{13}=a_{31}=\\frac{-2}{2}=-1\\)</span>，<span class=\"math-inline\">\\(a_{23}=a_{32}=0\\)</span>，所以</p>\n<div class=\"math-display\">$$\nA=\\begin{pmatrix}2&amp;2&amp;-1\\\\2&amp;3&amp;0\\\\-1&amp;0&amp;-1\\end{pmatrix}.\n$$</div>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>正交变换化二次型为标准形</h2>\n<p><strong>定理</strong>：任给二次型 <span class=\"math-inline\">\\(f(x)=x^TAx\\)</span>（<span class=\"math-inline\">\\(A^T=A\\)</span>），总有正交变换 <span class=\"math-inline\">\\(x=Py\\)</span>（<span class=\"math-inline\">\\(P\\)</span> 为正交矩阵），使</p>\n<div class=\"math-display\">$$\nf=x^TAx=\\lambda_1y_1^2+\\lambda_2y_2^2+\\cdots+\\lambda_ny_n^2,\n$$</div>\n<p>其中 <span class=\"math-inline\">\\(\\lambda_1,\\dots,\\lambda_n\\)</span> 是 <span class=\"math-inline\">\\(A\\)</span> 的特征值。该形式称为 <span class=\"math-inline\">\\(f\\)</span> 的<strong>标准形</strong>。</p>\n<p>步骤：</p>\n<ol><li>写出二次型的对称矩阵 <span class=\"math-inline\">\\(A\\)</span>；</li><li>求 <span class=\"math-inline\">\\(A\\)</span> 的特征值；</li><li>求对应的特征向量，重特征值内部正交化，全部单位化，构成正交矩阵 <span class=\"math-inline\">\\(P\\)</span>；</li><li>作正交变换 <span class=\"math-inline\">\\(x=Py\\)</span>，得到标准形 <span class=\"math-inline\">\\(\\sum\\lambda_i y_i^2\\)</span>。</li></ol>\n<p><strong>惯性定理</strong>：无论用哪种可逆线性变换化二次型为标准形，标准形中正系数的个数 <span class=\"math-inline\">\\(p\\)</span> 和负系数的个数 <span class=\"math-inline\">\\(q\\)</span> 是唯一确定的，称为<strong>惯性指数</strong>；<span class=\"math-inline\">\\(p+q=R(A)\\)</span>。进一步把正系数化为 <span class=\"math-inline\">\\(1\\)</span>、负系数化为 <span class=\"math-inline\">\\(-1\\)</span>，得到<strong>规范形</strong> <span class=\"math-inline\">\\(y_1^2+\\cdots+y_p^2-y_{p+1}^2-\\cdots-y_{p+q}^2\\)</span>。</p>\n<h3 class=\"md-h3\">例题</h3>\n<p>化二次型 <span class=\"math-inline\">\\(f=2x_1^2+2x_2^2+2x_1x_2\\)</span> 为标准形。</p>\n<p>矩阵 <span class=\"math-inline\">\\(A=\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}\\)</span>，特征值为 <span class=\"math-inline\">\\(3,1\\)</span>（见 §5.2），正交矩阵 <span class=\"math-inline\">\\(P=\\frac1{\\sqrt2}\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix}\\)</span>。作正交变换 <span class=\"math-inline\">\\(x=Py\\)</span>，得</p>\n<div class=\"math-display\">$$\nf=3y_1^2+y_2^2.\n$$</div>\n<p>正惯性指数 <span class=\"math-inline\">\\(2\\)</span>，负惯性指数 <span class=\"math-inline\">\\(0\\)</span>。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>写二次型矩阵时交叉项系数要除以 <span class=\"math-inline\">\\(2\\)</span> 分给对称位置。</li><li>正交变换要求 <span class=\"math-inline\">\\(P\\)</span> 为正交矩阵，特征向量要单位化；若重特征值还需正交化。</li><li>标准形中系数是 <span class=\"math-inline\">\\(A\\)</span> 的特征值；用配方法得到的标准形系数则不一定是特征值（第五章 §6）。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>二次型 <span class=\"math-inline\">\\(f=x^TAx\\)</span>，<span class=\"math-inline\">\\(A\\)</span> 实对称；可逆线性变换对应矩阵合同 <span class=\"math-inline\">\\(C^TAC\\)</span>。</li><li>正交变换 <span class=\"math-inline\">\\(x=Py\\)</span> 化标准形：系数为 <span class=\"math-inline\">\\(A\\)</span> 的特征值。</li><li>惯性定理：正、负惯性指数不变；规范形由惯性指数唯一确定。</li></ul>",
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
          "html": "<h1 class=\"md-h1\">6.1 线性空间的定义与性质</h1>\n<h2 class=\"md-h2\">学习目标</h2>\n<ul><li>理解线性空间的定义与八条运算律</li><li>掌握线性空间的典型例子</li><li>掌握子空间的定义与判定定理</li></ul>\n<h2 id=\"kp-1\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 1</span>线性空间的定义与例子</h2>\n<h3 class=\"md-h3\">定义</h3>\n<p>设 <span class=\"math-inline\">\\(V\\)</span> 是一个非空集合，<span class=\"math-inline\">\\(\\mathbb R\\)</span> 为实数域。如果在 <span class=\"math-inline\">\\(V\\)</span> 中定义了两种运算：</p>\n<ul><li><strong>加法</strong>：对任意 <span class=\"math-inline\">\\(\\alpha,\\beta\\in V\\)</span>，有唯一的 <span class=\"math-inline\">\\(\\alpha+\\beta\\in V\\)</span>；</li><li><strong>数乘</strong>：对任意 <span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span> 与 <span class=\"math-inline\">\\(\\alpha\\in V\\)</span>，有唯一的 <span class=\"math-inline\">\\(\\lambda\\alpha\\in V\\)</span>；</li></ul>\n<p>并且满足以下八条运算律（对任意 <span class=\"math-inline\">\\(\\alpha,\\beta,\\gamma\\in V\\)</span>，<span class=\"math-inline\">\\(\\lambda,\\mu\\in\\mathbb R\\)</span>）：</p>\n<ol><li><span class=\"math-inline\">\\(\\alpha+\\beta=\\beta+\\alpha\\)</span>；</li><li><span class=\"math-inline\">\\((\\alpha+\\beta)+\\gamma=\\alpha+(\\beta+\\gamma)\\)</span>；</li><li>存在零元素 <span class=\"math-inline\">\\(0\\in V\\)</span>，使 <span class=\"math-inline\">\\(\\alpha+0=\\alpha\\)</span>；</li><li>对每个 <span class=\"math-inline\">\\(\\alpha\\)</span> 存在负元素 <span class=\"math-inline\">\\(-\\alpha\\)</span>，使 <span class=\"math-inline\">\\(\\alpha+(-\\alpha)=0\\)</span>；</li><li><span class=\"math-inline\">\\(1\\alpha=\\alpha\\)</span>；</li><li><span class=\"math-inline\">\\(\\lambda(\\mu\\alpha)=(\\lambda\\mu)\\alpha\\)</span>；</li><li><span class=\"math-inline\">\\((\\lambda+\\mu)\\alpha=\\lambda\\alpha+\\mu\\alpha\\)</span>；</li><li><span class=\"math-inline\">\\(\\lambda(\\alpha+\\beta)=\\lambda\\alpha+\\lambda\\beta\\)</span>。</li></ol>\n<p>则称 <span class=\"math-inline\">\\(V\\)</span> 为<strong>线性空间</strong>（或向量空间），<span class=\"math-inline\">\\(V\\)</span> 中的元素统称为<strong>向量</strong>（不一定是通常意义下的 <span class=\"math-inline\">\\(n\\)</span> 维数组）。</p>\n<p>基本性质：零元素唯一；负元素唯一；<span class=\"math-inline\">\\(0\\alpha=0\\)</span>；<span class=\"math-inline\">\\(\\lambda0=0\\)</span>；<span class=\"math-inline\">\\((-1)\\alpha=-\\alpha\\)</span>；若 <span class=\"math-inline\">\\(\\lambda\\alpha=0\\)</span> 则 <span class=\"math-inline\">\\(\\lambda=0\\)</span> 或 <span class=\"math-inline\">\\(\\alpha=0\\)</span>。</p>\n<h3 class=\"md-h3\">典型例子</h3>\n<ul><li><span class=\"math-inline\">\\(\\mathbb R^n\\)</span>：通常的 <span class=\"math-inline\">\\(n\\)</span> 维向量空间（维数 <span class=\"math-inline\">\\(n\\)</span>）；</li><li>矩阵空间 <span class=\"math-inline\">\\(M_{m\\times n}(\\mathbb R)\\)</span>：所有 <span class=\"math-inline\">\\(m\\times n\\)</span> 实矩阵，按矩阵加法与数乘；</li><li>多项式空间 <span class=\"math-inline\">\\(P_n[x]\\)</span>：次数不超过 <span class=\"math-inline\">\\(n\\)</span> 的多项式（含零多项式），<span class=\"math-inline\">\\(1,x,x^2,\\dots,x^n\\)</span> 是基，维数为 <span class=\"math-inline\">\\(n+1\\)</span>；全体多项式空间 <span class=\"math-inline\">\\(P[x]\\)</span> 是无限维的；</li><li>函数空间：闭区间 <span class=\"math-inline\">\\([a,b]\\)</span> 上全体实连续函数（或全体实函数），按函数加法与数乘；</li><li>齐次线性方程组 <span class=\"math-inline\">\\(Ax=0\\)</span> 的解空间 <span class=\"math-inline\">\\(S\\)</span>。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断集合 <span class=\"math-inline\">\\(V=\\{(x_1,x_2)\\in\\mathbb R^2\\mid x_2=x_1^2\\}\\)</span> 在通常的向量加法与数乘下是否为线性空间。</p>\n<p>取 <span class=\"math-inline\">\\(\\alpha=(1,1)\\in V\\)</span>，则 <span class=\"math-inline\">\\((-1)\\alpha=(-1,-1)\\)</span>，但 <span class=\"math-inline\">\\((-1)^2=1\\ne-1\\)</span>，故数乘不封闭，<span class=\"math-inline\">\\(V\\)</span> 不是线性空间（也不是子空间）。</p>\n<h2 id=\"kp-2\" class=\"kp-heading\"><span class=\"kp-badge\">知识点 2</span>子空间及其判定</h2>\n<h3 class=\"md-h3\">定义</h3>\n<p>设 <span class=\"math-inline\">\\(V\\)</span> 是线性空间，<span class=\"math-inline\">\\(L\\)</span> 是 <span class=\"math-inline\">\\(V\\)</span> 的一个非空子集，如果 <span class=\"math-inline\">\\(L\\)</span> 对于 <span class=\"math-inline\">\\(V\\)</span> 中所定义的加法与数乘两种运算也构成一个线性空间，则称 <span class=\"math-inline\">\\(L\\)</span> 为 <span class=\"math-inline\">\\(V\\)</span> 的<strong>子空间</strong>。</p>\n<p><strong>定理（子空间判定）</strong>：线性空间 <span class=\"math-inline\">\\(V\\)</span> 的非空子集 <span class=\"math-inline\">\\(L\\)</span> 构成子空间的充分必要条件是：<span class=\"math-inline\">\\(L\\)</span> 对加法和数乘两种运算封闭，即</p>\n<ul><li>若 <span class=\"math-inline\">\\(\\alpha,\\beta\\in L\\)</span>，则 <span class=\"math-inline\">\\(\\alpha+\\beta\\in L\\)</span>；</li><li>若 <span class=\"math-inline\">\\(\\alpha\\in L\\)</span>，<span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span>，则 <span class=\"math-inline\">\\(\\lambda\\alpha\\in L\\)</span>。</li></ul>\n<p>（也可用合二为一的条件：对任意 <span class=\"math-inline\">\\(\\alpha,\\beta\\in L\\)</span>，<span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span>，有 <span class=\"math-inline\">\\(\\lambda\\alpha+\\beta\\in L\\)</span>。）</p>\n<h3 class=\"md-h3\">常见例子</h3>\n<ul><li>零子空间 <span class=\"math-inline\">\\(\\{0\\}\\)</span> 和 <span class=\"math-inline\">\\(V\\)</span> 本身都是子空间；</li><li>齐次方程组的解空间是 <span class=\"math-inline\">\\(\\mathbb R^n\\)</span> 的子空间；</li><li>全体偶次多项式在多项式加法与数乘下构成子空间；</li><li>非齐次方程组 <span class=\"math-inline\">\\(Ax=b\\)</span>（<span class=\"math-inline\">\\(b\\ne0\\)</span>）的解集不是子空间（不含零向量，且对加法不封闭）。</li></ul>\n<h3 class=\"md-h3\">例题</h3>\n<p>判断 <span class=\"math-inline\">\\(L=\\{(x_1,x_2,x_3)^T\\in\\mathbb R^3\\mid x_1+2x_2=0\\}\\)</span> 是否为 <span class=\"math-inline\">\\(\\mathbb R^3\\)</span> 的子空间。</p>\n<p>任取 <span class=\"math-inline\">\\(\\alpha,\\beta\\in L\\)</span>，有 <span class=\"math-inline\">\\(\\alpha_1+2\\alpha_2=0\\)</span>、<span class=\"math-inline\">\\(\\beta_1+2\\beta_2=0\\)</span>，则 <span class=\"math-inline\">\\((\\alpha+\\beta)_1+2(\\alpha+\\beta)_2=0\\)</span>，所以 <span class=\"math-inline\">\\(\\alpha+\\beta\\in L\\)</span>；对任意 <span class=\"math-inline\">\\(\\lambda\\in\\mathbb R\\)</span>，<span class=\"math-inline\">\\((\\lambda\\alpha)_1+2(\\lambda\\alpha)_2=\\lambda(\\alpha_1+2\\alpha_2)=0\\)</span>，所以 <span class=\"math-inline\">\\(\\lambda\\alpha\\in L\\)</span>。故 <span class=\"math-inline\">\\(L\\)</span> 是子空间（它是齐次方程 <span class=\"math-inline\">\\(x_1+2x_2=0\\)</span> 的解空间）。</p>\n<h2 class=\"md-h2\">易错提醒</h2>\n<ul><li>证明是线性空间要验证完整的八条运算律；证明是子空间只需验证非空 + 对加法和数乘封闭。</li><li>验证子空间时，“数乘封闭”和“加法封闭”缺一不可。</li><li>集合中是否含零向量可作为快速否定：不含零向量的子集不可能是子空间。</li></ul>\n<h2 class=\"md-h2\">本节小结</h2>\n<ul><li>线性空间：非空集合 + 加法与数乘 + 八条运算律；元素是抽象的“向量”。</li><li>典型空间：<span class=\"math-inline\">\\(\\mathbb R^n\\)</span>、矩阵空间、多项式空间、函数空间、解空间。</li><li>子空间判定：非空且对加法、数乘封闭。</li></ul>",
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
              "stem": "多项式空间 $P_3[x]=\\{a_0+a_1x+a_2x^2+a_3x^3\\mid a_i\\in\\mathbb R\\}$ 的维数为 ____。",
              "answer": [
                "4"
              ],
              "explanation": "$1,x,x^2,x^3$ 线性无关且能表示任意次数不超过 $3$ 的多项式，故它们构成一个基，维数为 $4$。"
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
                "$\\operatorname{span}\\{(0,0,1)^T\\}$",
                "$\\operatorname{span}\\{(1,0,0)^T,(0,1,0)^T\\}$",
                "$\\operatorname{span}\\{(1,1,0)^T\\}$",
                "$\\{0\\}$"
              ],
              "answer": [
                0
              ],
              "explanation": "$T(x,y,z)=(0,0,0)$ 当且仅当 $x=0,y=0$，$z$ 任意，故核为 $\\{(0,0,z)^T\\}=\\operatorname{span}\\{(0,0,1)^T\\}$。"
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
              "explanation": "$T$ 在标准基下的矩阵为 $\\begin{pmatrix}1&1&0\\\\0&1&1\\\\1&2&1\\end{pmatrix}$，第三行等于第一行加第二行，前两行线性无关，故 $R(A)=2$，$T$ 的秩为 $2$。"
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
              "explanation": "$R(T)=2$，由维数定理 $\\dim T(V)+\\dim N_T=3$，得 $\\dim N_T=3-2=1$。（也可解 $x+y=0,\\ y+z=0$，得核为 $\\operatorname{span}\\{(-1,1,-1)^T\\}$。）"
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
