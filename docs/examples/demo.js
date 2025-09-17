// OpenLLMetry-JS 文档示例
// 注意：这是一个简化的示例，用于演示功能

console.log("🎉 开始运行 OpenLLMetry-JS 文档示例...\n");

// 模拟 Traceloop SDK 功能
const mockTraceloop = {
  initialize: (options) => {
    console.log("✅ Traceloop SDK 已初始化", options);
  },
  
  withWorkflow: async (config, fn) => {
    console.log(`📋 开始工作流: ${config.name}`);
    const result = await fn();
    console.log(`✅ 工作流完成: ${config.name}`);
    return result;
  },
  
  withAssociationProperties: async (properties, fn) => {
    console.log(`🔗 设置关联属性:`, properties);
    return await fn();
  },
  
  reportCustomMetric: (name, value) => {
    console.log(`📊 报告指标: ${name} = ${value}`);
  },
  
  forceFlush: async () => {
    console.log("🔄 强制刷新跟踪数据");
  }
};

// 初始化模拟 SDK
mockTraceloop.initialize({
  appName: "documentation-example",
  disableBatch: true
});

/**
 * 基础使用示例
 */
async function basicExample() {
  console.log("🚀 运行基础示例...");
  
  const result = await mockTraceloop.withWorkflow({ name: "basic_chat" }, async () => {
    console.log("  正在调用 OpenAI API...");
    // 模拟 API 调用延迟
    await new Promise(resolve => setTimeout(resolve, 100));
    return "为什么AI永远不会感到孤独？因为它总是有很多神经元陪着它！";
  });
  
  console.log("  响应:", result);
  return result;
}

/**
 * 装饰器示例（模拟）
 */
class ChatBot {
  constructor(model = "gpt-3.5-turbo") {
    this.model = model;
  }
  
  async generateResponse(userMessage) {
    console.log(`  正在使用 ${this.model} 生成回复...`);
    await new Promise(resolve => setTimeout(resolve, 100));
    return `这是一个模拟回复，针对消息: "${userMessage}"`;
  }
  
  async processInput(input) {
    console.log("  处理用户输入...");
    return input.trim().toLowerCase();
  }
  
  async handleChat(message) {
    // 在真实场景中，这些方法会被装饰器包装
    return await mockTraceloop.withWorkflow({ name: "chat_agent" }, async () => {
      const processedInput = await this.processInput(message);
      return await this.generateResponse(processedInput);
    });
  }
}

async function decoratorExample() {
  console.log("🎯 运行装饰器示例...");
  
  const bot = new ChatBot("gpt-4");
  const response = await bot.handleChat("你好，世界！");
  console.log("  聊天机器人响应:", response);
  return response;
}

/**
 * 关联属性示例
 */
async function associationPropertiesExample() {
  console.log("🔗 运行关联属性示例...");
  
  await mockTraceloop.withAssociationProperties(
    { 
      userId: "user123", 
      sessionId: "session456",
      userType: "premium" 
    },
    async () => {
      console.log("  在关联属性上下文中执行操作...");
      
      const result1 = await mockTraceloop.withWorkflow({ name: "user_operation_1" }, async () => {
        return "操作1完成";
      });
      
      const result2 = await mockTraceloop.withWorkflow({ name: "user_operation_2" }, async () => {
        return "操作2完成";
      });
      
      console.log("  关联属性示例结果:", { result1, result2 });
      return { result1, result2 };
    }
  );
}

/**
 * 自定义指标示例
 */
async function customMetricsExample() {
  console.log("📊 运行自定义指标示例...");
  
  await mockTraceloop.withWorkflow({ name: "metrics_demo" }, async () => {
    // 报告各种自定义指标
    mockTraceloop.reportCustomMetric("response_quality", 0.95);
    mockTraceloop.reportCustomMetric("processing_time_ms", 150.5);
    mockTraceloop.reportCustomMetric("user_satisfaction", 4.8);
    mockTraceloop.reportCustomMetric("cache_hit_rate", 0.75);
    
    console.log("  自定义指标已报告");
    
    // 模拟一些处理时间
    await new Promise(resolve => setTimeout(resolve, 50));
    
    return "指标示例完成";
  });
}

/**
 * 运行所有示例
 */
async function runAllExamples() {
  try {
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
    await mockTraceloop.forceFlush();
    
  } catch (error) {
    console.error("❌ 示例运行出错:", error);
  }
}

// 运行示例
if (require.main === module) {
  runAllExamples();
}

module.exports = {
  basicExample,
  decoratorExample,
  associationPropertiesExample,
  customMetricsExample,
  runAllExamples
};