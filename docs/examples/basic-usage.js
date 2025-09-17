const traceloop = require("../../packages/traceloop-sdk/dist");
// 初始化 Traceloop SDK
traceloop.initialize({
    appName: "documentation-example",
    disableBatch: true,
    tracingEnabled: false, // 禁用跟踪以避免错误
    // 在实际使用中，请配置您的 API 密钥
    // apiKey: process.env.TRACELOOP_API_KEY
});
// 模拟 OpenAI 客户端
const openai = {
    chat: {
        completions: {
            create: async (params) => {
                // 模拟 API 调用
                return {
                    choices: [{
                            message: {
                                content: "这是一个模拟的 OpenAI 响应"
                            }
                        }]
                };
            }
        }
    }
};
/**
 * 基础使用示例 - 使用 withWorkflow 包装函数
 */
async function basicExample() {
    console.log("🚀 运行基础示例...");
    try {
        const result = await traceloop.withWorkflow({ name: "basic_chat" }, async () => {
            // 模拟 API 调用 - 在实际使用中，这里会是真实的 OpenAI 调用
            console.log("正在调用 OpenAI API...");
            // 实际的 OpenAI 调用会是这样：
            // const completion = await openai.chat.completions.create({
            //   messages: [
            //     { role: "user", content: "请告诉我一个关于人工智能的笑话" }
            //   ],
            //   model: "gpt-3.5-turbo"
            // });
            // return completion.choices[0].message.content;
            // 模拟响应
            return "为什么AI永远不会感到孤独？因为它总是有很多神经元陪着它！";
        });
        console.log("✅ 响应:", result);
        return result;
    }
    catch (error) {
        console.error("❌ 基础示例出错:", error.message);
    }
}
/**
 * 装饰器示例 - 使用 @workflow 装饰器
 */
class ChatBot {
    constructor(model = "gpt-3.5-turbo") {
        this.model = model;
    }
    // @traceloop.workflow({ name: "generate_response" })
    async generateResponse(userMessage) {
        console.log(`正在使用 ${this.model} 生成回复...`);
        // 模拟处理延迟
        await new Promise(resolve => setTimeout(resolve, 100));
        // 在实际使用中，这里会是真实的 API 调用
        return `这是一个模拟回复，针对消息: "${userMessage}"`;
    }
    // @traceloop.task({ name: "process_input" })
    async processInput(input) {
        console.log("处理用户输入...");
        return input.trim().toLowerCase();
    }
    // @traceloop.agent({ name: "chat_agent" })
    async handleChat(message) {
        const processedInput = await this.processInput(message);
        return await this.generateResponse(processedInput);
    }
}
/**
 * 装饰器使用示例
 */
async function decoratorExample() {
    console.log("🎯 运行装饰器示例...");
    try {
        const bot = new ChatBot("gpt-4");
        const response = await bot.handleChat("你好，世界！");
        console.log("✅ 聊天机器人响应:", response);
        return response;
    }
    catch (error) {
        console.error("❌ 装饰器示例出错:", error.message);
    }
}
/**
 * 关联属性示例
 */
async function associationPropertiesExample() {
    console.log("🔗 运行关联属性示例...");
    try {
        // 使用关联属性跟踪用户上下文
        await traceloop.withAssociationProperties({
            userId: "user123",
            sessionId: "session456",
            userType: "premium"
        }, async () => {
            console.log("在关联属性上下文中执行操作...");
            // 这个工作流会包含上面定义的关联属性
            const result1 = await traceloop.withWorkflow({ name: "user_operation_1" }, async () => {
                return "操作1完成";
            });
            const result2 = await traceloop.withWorkflow({ name: "user_operation_2" }, async () => {
                return "操作2完成";
            });
            console.log("✅ 关联属性示例结果:", { result1, result2 });
            return { result1, result2 };
        });
    }
    catch (error) {
        console.error("❌ 关联属性示例出错:", error.message);
    }
}
/**
 * 自定义指标示例
 */
async function customMetricsExample() {
    console.log("📊 运行自定义指标示例...");
    try {
        await traceloop.withWorkflow({ name: "metrics_demo" }, async () => {
            // 报告各种自定义指标
            traceloop.reportCustomMetric("response_quality", 0.95);
            traceloop.reportCustomMetric("processing_time_ms", 150.5);
            traceloop.reportCustomMetric("user_satisfaction", 4.8);
            traceloop.reportCustomMetric("cache_hit_rate", 0.75);
            console.log("✅ 自定义指标已报告");
            // 模拟一些处理时间
            await new Promise(resolve => setTimeout(resolve, 50));
            return "指标示例完成";
        });
    }
    catch (error) {
        console.error("❌ 自定义指标示例出错:", error.message);
    }
}
/**
 * 运行所有示例
 */
async function runAllExamples() {
    console.log("🎉 开始运行 OpenLLMetry-JS 文档示例...\n");
    // 运行各个示例
    await basicExample();
    console.log("");
    await decoratorExample();
    console.log("");
    await associationPropertiesExample();
    console.log("");
    await customMetricsExample();
    console.log("");
    console.log("🎉 所有示例运行完成！");
    console.log("\n📝 注意:");
    console.log("- 这些示例使用模拟数据来演示功能");
    console.log("- 在实际使用中，请配置正确的 API 密钥");
    console.log("- 跟踪数据会根据您的配置发送到相应的可观测性平台");
    // 强制刷新所有跟踪数据
    await traceloop.forceFlush();
}
// 运行示例（如果直接执行此文件）
if (require.main === module) {
    runAllExamples().catch(console.error);
}
// 导出函数供其他文件使用
module.exports = {
    basicExample,
    decoratorExample,
    associationPropertiesExample,
    customMetricsExample,
    runAllExamples
};
