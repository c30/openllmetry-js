# 示例代码说明

本目录包含了 OpenLLMetry-JS 用户文档中的示例代码，用于演示各种功能的使用方法。

## 文件说明

### `basic-usage.ts`
基础使用示例，包含：
- 基本的 withWorkflow 使用
- 装饰器使用 (@workflow, @task, @agent)
- 关联属性 (withAssociationProperties)
- 自定义指标 (reportCustomMetric)

## 运行示例

这些示例使用模拟数据来演示功能，不需要真实的 API 密钥即可运行：

```bash
# 编译并运行基础示例
cd docs/examples
npx tsc basic-usage.ts && node basic-usage.js
```

## 实际使用

在实际项目中使用时，请：

1. 配置正确的环境变量：
```bash
export TRACELOOP_API_KEY="your-api-key"
export OPENAI_API_KEY="your-openai-key"
```

2. 取消示例代码中的注释，启用真实的 API 调用

3. 根据需要调整配置选项

## 注意事项

- 这些示例仅用于演示目的
- 在生产环境中请使用真实的 API 密钥
- 跟踪数据会根据您的配置发送到相应的可观测性平台