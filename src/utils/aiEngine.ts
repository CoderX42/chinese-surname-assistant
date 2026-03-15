import type { SurnameData } from '@/data/surnames';
import { getSurnameData, getAllSurnames } from '@/data/surnames';

// 问题类型定义
export type QuestionType = 
  | 'origin'      // 起源
  | 'occupation'  // 祖先职业
  | 'identity'    // 古代身份
  | 'celebrity'   // 名人
  | 'story'       // 故事
  | 'culture'     // 文化
  | 'trivia'      // 趣味
  | 'generate'    // 生成卡片
  | 'general';    // 综合

// 问题模式匹配规则
interface PatternRule {
  patterns: RegExp[];
  type: QuestionType;
}

const patternRules: PatternRule[] = [
  {
    type: 'origin',
    patterns: [
      /起源|来源|由来|怎么来|从哪来|历史|根源|发源/,
      /姓.*怎么来的|姓.*起源/,
    ]
  },
  {
    type: 'occupation',
    patterns: [
      /祖先.*(做|干|是).*(的|什么)|职业|工作|做什么|干什么|职位/,
      /祖上|先辈.*(做|干)|古代.*(做|干)/,
    ]
  },
  {
    type: 'identity',
    patterns: [
      /身份|地位|古代.*(是|身份)|社会地位|什么.*(人|地位)/,
      /贵族|平民|王室|皇族|帝王/,
    ]
  },
  {
    type: 'celebrity',
    patterns: [
      /名人|历史人物|有谁|名人|出名|著名|历史人物/,
      /哪些.*(人|名人)|什么.*名人/,
    ]
  },
  {
    type: 'story',
    patterns: [
      /故事|典故|传说|事迹|经历|传奇/,
      /有趣.*(事|故事)|什么.*故事/,
    ]
  },
  {
    type: 'culture',
    patterns: [
      /文化|含义|意义|内涵|寓意|代表/,
      /成语|诗词|典故|文化/,
    ]
  },
  {
    type: 'trivia',
    patterns: [
      /趣味|有趣|好玩|冷知识|小知识|分布|人口|排名/,
      /现在|如今|现代|今天/,
    ]
  },
  {
    type: 'generate',
    patterns: [
      /生成|卡片|身份.*卡片|古代.*身份|家训|家族/,
      /我的.*(身份|卡片)|制作.*卡片/,
    ]
  },
];

// 从输入中提取姓氏
export function extractSurname(input: string): string | null {
  const allSurnames = getAllSurnames();
  
  // 先尝试匹配"X姓"的格式
  const surnamePattern = /([\u4e00-\u9fa5])姓/;
  const match = input.match(surnamePattern);
  if (match) {
    const possibleSurname = match[1];
    if (allSurnames.includes(possibleSurname)) {
      return possibleSurname;
    }
  }
  
  // 遍历所有姓氏进行匹配
  for (const surname of allSurnames) {
    if (input.includes(surname)) {
      return surname;
    }
  }
  
  return null;
}

// 识别问题类型
export function detectQuestionType(input: string): QuestionType {
  for (const rule of patternRules) {
    for (const pattern of rule.patterns) {
      if (pattern.test(input)) {
        return rule.type;
      }
    }
  }
  return 'general';
}

// 生成起源回复
function generateOriginReply(data: SurnameData): string {
  return `【${data.surname}姓起源】

${data.origin.story}

📜 **得姓始祖**：${data.origin.ancestor}
🏛️ **起源朝代**：${data.origin.dynasty}
🌳 **姓氏源流**：${data.origin.source}

${data.surname}姓历经数千年传承，至今已成为中国第${data.rank}大姓，人口约${data.population}。`;
}

// 生成祖先职业回复
function generateOccupationReply(data: SurnameData): string {
  return `【${data.surname}姓祖先职业】

${data.surname}姓的祖先担任「${data.occupation.title}」，这是${data.occupation.description}

👔 **职位等级**：${data.occupation.level}
📋 **主要职责**：${data.occupation.description.split('。')[0]}。

这一职业反映了${data.surname}姓祖先在古代社会中的重要地位和特殊技能。`;
}

// 生成古代身份回复
function generateIdentityReply(data: SurnameData): string {
  return `【${data.surname}姓古代身份】

${data.surname}姓在古代属于「${data.identity.status}」。

🏰 **郡望**：${data.identity.county}
🏛️ **堂号**：${data.identity.hall}
🗺️ **主要分布**：${data.identity.region.join('、')}

${data.surname}姓在历史上享有崇高的社会地位，历代名人辈出，是中国传统文化中的重要姓氏之一。`;
}

// 生成名人回复
function generateCelebrityReply(data: SurnameData): string {
  const celebrities = data.celebrities.map((c, i) => 
    `${i + 1}. **${c.name}**（${c.dynasty}）
   ${c.title}
   ${c.story}`
  ).join('\n\n');

  return `【${data.surname}姓名人】

${data.surname}姓历史上名人辈出，以下是几位代表性人物：

${celebrities}

这些名人的成就为${data.surname}姓增添了光彩，也为中华文化做出了重要贡献。`;
}

// 生成故事回复
function generateStoryReply(data: SurnameData): string {
  const stories = data.celebrities.slice(0, 2).map(c => 
    `**${c.name}的故事**：\n${c.story}`
  ).join('\n\n');

  return `【${data.surname}姓故事与典故】

${stories}

📖 **相关典故**：
${data.culture.allusions.map(a => `• ${a}`).join('\n')}

这些故事和典故展现了${data.surname}姓的历史底蕴和文化传承。`;
}

// 生成文化回复
function generateCultureReply(data: SurnameData): string {
  return `【${data.surname}姓文化】

${data.surname}姓承载着丰富的文化内涵：

📜 **相关成语**：
${data.culture.idioms.map(i => `• ${i}`).join('\n')}

✒️ **相关诗词**：
${data.culture.poems.map(p => `• 「${p}」`).join('\n')}

📚 **历史典故**：
${data.culture.allusions.map(a => `• ${a}`).join('\n')}

这些文化元素体现了${data.surname}姓在中华文化中的重要地位和深远影响。`;
}

// 生成趣味回复
function generateTriviaReply(data: SurnameData): string {
  return `【${data.surname}姓趣味解读】

📊 **人口数据**：
• 全国排名：第${data.rank}位
• 人口数量：约${data.population}
• 人口占比：${data.trivia.percentage}

🗺️ **现代分布**：
${data.trivia.distribution}

💡 **有趣事实**：
${data.trivia.facts.map(f => `• ${f}`).join('\n')}

${data.surname}姓从古至今，传承不息，是中华文明的重要组成部分！`;
}

// 生成综合回复
function generateGeneralReply(data: SurnameData): string {
  return `【${data.surname}姓档案】

${data.surname}姓，拼音${data.pinyin}，是中国第${data.rank}大姓，人口约${data.population}。

📜 **起源**：${data.origin.story.substring(0, 100)}...

👔 **祖先职业**：${data.occupation.title} - ${data.occupation.description.substring(0, 80)}...

🏛️ **古代身份**：${data.identity.status}

👤 **代表名人**：${data.celebrities.map(c => c.name).join('、')}

您想了解${data.surname}姓的更多详细信息吗？可以问我：
• 「${data.surname}姓的起源」
• 「${data.surname}姓的祖先职业」
• 「${data.surname}姓的名人故事」`;
}

// 生成古代身份卡片内容
export interface IdentityCardData {
  surname: string;
  name: string;
  identity: string;
  familyIntro: string;
  motto: string;
}

export function generateIdentityCard(surname: string, name: string = ''): IdentityCardData {
  const data = getSurnameData(surname);
  if (!data) {
    return {
      surname,
      name: name || '某某',
      identity: '未知身份',
      familyIntro: '暂无相关家族信息',
      motto: '忠厚传家久，诗书继世长'
    };
  }

  const identities = [
    '翰林院侍读学士',
    '礼部侍郎',
    '户部尚书',
    '镇国将军',
    '太子少傅',
    '御史大夫',
    '太常寺卿',
    '国子监祭酒',
    '通政使司通政使',
    '大理寺少卿',
  ];

  const mottos = [
    '忠孝传家远，诗书继世长',
    '积德行善，福泽绵长',
    '耕读传家，勤俭持家',
    '明德惟馨，笃行致远',
    '修身齐家，治国平天下',
    '博学审问，慎思明辨',
    '温良恭俭，礼义廉耻',
  ];

  const randomIdentity = identities[Math.floor(Math.random() * identities.length)];
  const randomMotto = mottos[Math.floor(Math.random() * mottos.length)];

  return {
    surname: data.surname,
    name: name || data.surname + '氏后人',
    identity: randomIdentity,
    familyIntro: `${data.identity.county.split('、')[0]}${data.surname}氏，${data.origin.source}后裔，世代${data.occupation.level === '王室贵族' ? '书香' : data.occupation.level === '诸侯国君' ? '显贵' : '忠良'}之家。祖上${data.occupation.title}，${data.occupation.description.substring(0, 50)}...`,
    motto: randomMotto,
  };
}

// 生成身份卡片回复
function generateCardReply(data: SurnameData, userName: string = ''): string {
  const card = generateIdentityCard(data.surname, userName);
  
  return `【${data.surname}氏古代身份卡片】

🏛️ **身份**：${card.identity}
📜 **家族**：${card.familyIntro}
📖 **家训**：${card.motto}

为您生成的古代身份已准备就绪！您可以在「我的」页面查看和下载完整的身份卡片。

💡 **小贴士**：${data.surname}姓在历史上${data.celebrities.length > 0 ? `出过${data.celebrities[0].name}等名人` : '也是名门望族'}，您的古代身份与此姓氏的历史地位相符。`;
}

// 主回复生成函数
export function generateAIResponse(input: string, userName: string = ''): {
  type: QuestionType;
  surname: string | null;
  content: string;
  cardData?: IdentityCardData;
} {
  const surname = extractSurname(input);
  
  if (!surname) {
    return {
      type: 'general',
      surname: null,
      content: `抱歉，我没有识别到您询问的姓氏。

请尝试以下格式：
• 「李姓的起源是什么？」
• 「王姓的祖先是做什么的？」
• 「张姓有哪些名人？」

或者直接从下方选择热门姓氏开始探索！`,
    };
  }

  const data = getSurnameData(surname);
  
  if (!data) {
    return {
      type: 'general',
      surname,
      content: `抱歉，我暂时没有找到「${surname}姓」的详细资料。

目前我的数据库包含以下姓氏：${getAllSurnames().slice(0, 10).join('、')}等。

您可以尝试询问其他姓氏，或者告诉我您想了解的具体内容，我会尽力为您解答。`,
    };
  }

  const questionType = detectQuestionType(input);

  let content: string;
  let cardData: IdentityCardData | undefined;

  switch (questionType) {
    case 'origin':
      content = generateOriginReply(data);
      break;
    case 'occupation':
      content = generateOccupationReply(data);
      break;
    case 'identity':
      content = generateIdentityReply(data);
      break;
    case 'celebrity':
      content = generateCelebrityReply(data);
      break;
    case 'story':
      content = generateStoryReply(data);
      break;
    case 'culture':
      content = generateCultureReply(data);
      break;
    case 'trivia':
      content = generateTriviaReply(data);
      break;
    case 'generate':
      cardData = generateIdentityCard(surname, userName);
      content = generateCardReply(data, userName);
      break;
    default:
      content = generateGeneralReply(data);
  }

  return {
    type: questionType,
    surname,
    content,
    cardData,
  };
}

// 生成欢迎消息
export function generateWelcomeMessage(): string {
  return `🏛️ 欢迎来到百家姓AI姓氏溯源助手

我是您的姓氏文化向导，可以帮您：
• 🔍 查询姓氏起源与历史
• 👔 了解祖先职业与身份
• 👤 探索姓氏名人与故事
• 📜 生成专属古代身份卡片

请直接输入您想了解的姓氏，例如：
「李姓的祖先是做什么的？」
「王姓的起源是什么？」
「张姓有哪些名人？」

或者点击下方热门姓氏快速开始！`;
}

// 生成示例问题
export function getExampleQuestions(): string[] {
  return [
    '李姓的祖先是做什么的？',
    '王姓的起源是什么？',
    '张姓有哪些名人？',
    '刘姓的古代身份是什么？',
    '生成我的古代身份卡片',
  ];
}

export default {
  generateAIResponse,
  extractSurname,
  detectQuestionType,
  generateIdentityCard,
  generateWelcomeMessage,
  getExampleQuestions,
};
