# 数据模型规划

首期建议使用 PostgreSQL。以下是逻辑实体，后续用 Prisma schema 落地。

## 核心表

- `products`: id、name、category、merchant_name、product_url、affiliate_url、commission_rate、price_text、status、created_at、updated_at
- `product_facts`: id、product_id、fact_type、fact_value、source_url、verified_at、verified_by
- `product_assets`: id、product_id、asset_type、storage_key、alt_text、source、created_at
- `video_plans`: id、plan_date、product_id、content_angle、format、target_platform、status
- `scripts`: id、plan_id、hook、spoken_script、shot_list_json、caption_text、prompt_version、created_at
- `video_tasks`: id、plan_id、provider、provider_task_id、status、request_json、error_message、started_at、finished_at
- `videos`: id、plan_id、storage_key、duration_seconds、cover_key、version、created_at
- `reviews`: id、video_id、reviewer、fact_check_status、compliance_status、ai_label_status、notes、reviewed_at
- `publications`: id、video_id、platform、post_url、published_at、operator
- `analytics_daily`: id、publication_id、metric_date、views、likes、comments、shares、clicks、orders、commission_amount

## 关键约束

- 商品事实应记录来源与核实时间，不能只保存一段无来源的营销文案。
- 佣金比例和商品价格可能变化，应保存快照或变更记录。
- 一个选题可对应多版脚本和多版成片。
- 视频任务需保存供应商任务 ID 与脱敏请求摘要，禁止保存 API 密钥。
- 发布记录和数据指标应与视频版本关联，避免复盘时串数据。
- 演示商品与真实商品需区分；上线前移除种子演示数据。
