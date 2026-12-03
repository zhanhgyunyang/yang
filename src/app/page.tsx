"use client";

import { useMemo, useState } from "react";

type Product = { id: number; name: string; category: string; commission: string; status: string };

const initialProducts: Product[] = [
  { id: 1, name: "示例：每日坚果组合", category: "食品", commission: "20%", status: "待补充资料" },
  { id: 2, name: "示例：厨房清洁湿巾", category: "日用品", commission: "15%", status: "待补充资料" },
  { id: 3, name: "示例：即食杂粮粥", category: "食品", commission: "18%", status: "待补充资料" }
];

export default function Home() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("食品");
  const [commission, setCommission] = useState("");

  const filtered = useMemo(() => products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())), [products, search]);

  function addProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return;
    setProducts((items) => [{ id: Date.now(), name: name.trim(), category, commission: commission.trim() || "待确认", status: "待补充资料" }, ...items]);
    setName("");
    setCommission("");
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">阳's AI 工作台<small>VIDEO COMMERCE OS</small></div>
        <div className="nav-label">工作空间</div>
        <div className="nav-item active"><span className="nav-icon">▦</span>工作总览</div>
        <div className="nav-item"><span className="nav-icon">◇</span>商品管理</div>
        <div className="nav-item"><span className="nav-icon">✳</span>AI 脚本工作台</div>
        <div className="nav-item"><span className="nav-icon">▷</span>视频生产中心</div>
        <div className="nav-item"><span className="nav-icon">✓</span>审核与发布</div>
        <div className="nav-item"><span className="nav-icon">⌁</span>数据分析</div>
        <div className="nav-label" style={{ marginTop: 22 }}>系统</div>
        <div className="nav-item"><span className="nav-icon">⚙</span>系统设置</div>
        <div className="side-note">当前为 MVP 原型<br />演示数据仅用于界面预览。接入数据库与模型服务后启用完整流程。</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">工作空间&nbsp; / &nbsp;工作总览</div>
          <div className="avatar">阳</div>
        </header>
        <div className="content">
          <div className="heading">
            <div><h1>早上好，阳</h1><div className="subheading">今天也开始稳定产出好内容吧。你的目标是每天发布 3 条短视频。</div></div>
            <button className="primary" onClick={() => document.getElementById("new-product")?.focus()}>＋ 添加商品</button>
          </div>

          <section className="stats">
            <div className="stat"><div className="stat-label">商品库</div><div className="stat-value">{products.length}</div><div className="stat-foot">个商品条目（含演示数据）</div></div>
            <div className="stat"><div className="stat-label">今日视频目标</div><div className="stat-value">0 <span style={{fontSize:13,color:"#929aa6",fontWeight:500}}>/ 3</span></div><div className="stat-foot">完成后更新生产记录</div></div>
            <div className="stat"><div className="stat-label">待审核视频</div><div className="stat-value">0</div><div className="stat-foot">发布前需要人工确认</div></div>
            <div className="stat"><div className="stat-label">累计发布</div><div className="stat-value">0</div><div className="stat-foot">接入发布记录后统计</div></div>
          </section>

          <section className="panel">
            <div className="panel-head"><div><div className="panel-title">今日内容计划</div><div className="panel-hint">建议采用食品展示、日用品场景、轮换测试的内容组合</div></div><span className="pill blue">每日目标 3 条</span></div>
            <div className="task-grid">
              <div className="task"><div className="task-top"><span className="pill">01 · 食品</span><span className="pill amber">待规划</span></div><div className="task-title">食品卖点与使用场景</div><div className="task-desc">围绕真实配料、规格、口味与适用场景制作展示内容。</div></div>
              <div className="task"><div className="task-top"><span className="pill">02 · 日用品</span><span className="pill amber">待规划</span></div><div className="task-title">日常使用演示</div><div className="task-desc">突出实际用途、使用方式与可验证的产品特点。</div></div>
              <div className="task"><div className="task-top"><span className="pill">03 · 混合轮换</span><span className="pill amber">待规划</span></div><div className="task-title">短剧情 / 真人讲解</div><div className="task-desc">测试不同开场、表达方式与商品组合的内容效果。</div></div>
            </div>
            <div className="progress"><span /></div>
            <div className="panel-hint">生产流程：商品资料 → 选题脚本 → 视频生成 → 人工审核 → 发布 → 数据复盘</div>
          </section>

          <section className="panel">
            <div className="panel-head"><div><div className="panel-title">商品管理</div><div className="panel-hint">先录入准备推广的商品，后续 AI 才能依据真实资料写脚本</div></div><span className="pill green">达人带货模式</span></div>
            <form className="form-row" onSubmit={addProduct} style={{marginBottom:16}}>
              <input id="new-product" className="field" placeholder="输入商品名称" value={name} onChange={(e) => setName(e.target.value)} required />
              <select className="field" value={category} onChange={(e) => setCategory(e.target.value)}><option>食品</option><option>日用品</option><option>其他</option></select>
              <input className="field" placeholder="佣金比例（如 20%）" value={commission} onChange={(e) => setCommission(e.target.value)} />
              <button className="primary" type="submit">保存商品</button>
            </form>
            <div className="toolbar" style={{marginBottom:10}}><input className="search" placeholder="搜索商品名称…" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
            <div className="table-wrap">
              <table><thead><tr><th>商品名称</th><th>分类</th><th>佣金</th><th>资料状态</th></tr></thead>
                <tbody>{filtered.map((p) => <tr key={p.id}><td><div className="product-name">{p.name}</div><div className="product-sub">商品 #{p.id}</div></td><td>{p.category}</td><td>{p.commission}</td><td><span className="pill amber">{p.status}</span></td></tr>)}
                {filtered.length === 0 && <tr><td colSpan={4} className="empty">没有找到商品，试试添加一个商品。</td></tr>}</tbody>
              </table>
            </div>
          </section>
          <div className="footer-note">提示：当前商品列表为浏览器内临时演示数据，刷新后会重置。下一阶段将接入 PostgreSQL 持久化、商品链接与图片素材。请勿在商品宣传中使用未经商家资料证实的功效、体验或评价。</div>
        </div>
      </main>
    </div>
  );
}
