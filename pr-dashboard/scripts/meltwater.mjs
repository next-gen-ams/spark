import { SNAPSHOT_LIMITS } from './snapshot-utils.mjs';

const API_BASE = 'https://api.meltwater.com';

const REVIEWED_TITLES = new Map(Object.entries({
  '著名学者去世，曾兼任C9大学教授': 'Prominent Scholar Dies; Previously Held a Professorship at a C9 University',
  '我们的家 热气腾腾 | 肖恩： 从“移动的家”到草原上的木屋': 'Our Warm, Bustling Home | Sean: From a Mobile Home to a Wooden House on the Grasslands',
  '700余所高校、万余件作品汇聚上海 第25届上海国际大学生广告节闭幕': 'More Than 700 Universities and 10,000 Works Gather in Shanghai as the 25th International College Student Advertising Festival Closes',
  '从领奖台到产业门口：第25届上海国际大学生广告节圆满闭幕': 'From the Awards Stage to Industry: The 25th Shanghai International College Student Advertising Festival Concludes',
  '衣迪阿诺×梁燕：当高校学术力量遇上“行走的彝族美学”': 'Yidi Anuo × Liang Yan: University Research Meets Living Yi Aesthetics',
  '咖啡渣变身3D打印建筑材料 皇家墨尔本理工大学探索废弃物再利用新路径': 'Coffee Grounds Become 3D-Printed Building Material as RMIT Explores New Ways to Reuse Waste',
  'Kalu Zhang荣膺今日之星：从会计到设计师，时隔31年再登模特赛场': 'Kalu Zhang Named Star of the Day: From Accountant to Designer, Returning to the Runway After 31 Years',
  '澳洲动画专业博士留学入学要求一览': 'Entry Requirements for Animation PhD Study in Australia',
  '探校 | 怕中考锁死、怕高一选错？松江爱菊给出第三条升学路': 'School Visit | Songjiang Aiju Offers a Third Education Pathway Beyond Exam and Subject-Choice Concerns',
  '2026 广东初中毕业留学新加坡本科机构推荐：粤港教育等低龄升学盘点指南': '2026 Guide to Singapore Undergraduate Study Agencies for Guangdong Junior Secondary Graduates, Including Yuegang Education',
  '皇艺伦艺圣马丁RMIT…我拿了英澳大满贯': 'Royal College of Art, University of the Arts London, Central Saint Martins, RMIT: I Received Offers Across the UK and Australia',
  '澳洲平面设计专业研究生有前途吗': 'What Are the Career Prospects for Graphic Design Postgraduates in Australia?',
  '台湾传媒类专业硕士留学申请难度等同于澳洲平面设计硕士申请': 'Applying for a Media Master’s in Taiwan Is as Competitive as Applying for a Graphic Design Master’s in Australia',
  '创意工作者反击AI数据抓取：RMIT推出免费网页扩展与机器无法读取的字体': 'Creative Workers Push Back Against AI Scraping: RMIT Releases a Free Browser Extension and a Machine-Unreadable Font',
  '预算832万 中国安全生产科学研究院采购仪器设备': 'China Academy of Safety Science and Technology Budgets RMB 8.32 Million for Equipment',
  '预算366.6万元 疆生产建设兵团第七师医院采购消毒供应中心设备': 'Xinjiang Production and Construction Corps Seventh Division Hospital Budgets RMB 3.666 Million for Sterile Supply Equipment',
  '2026年上海交互设计留学作品 垂直专精': '2026 Shanghai Interaction Design Study-Abroad Portfolios Focus on Specialisation',
  '游戏圈顶流齐聚，浙江加速打造游戏产业高地，这场大会看点拉满': 'Gaming Industry Leaders Gather as Zhejiang Builds Its Games Sector',
  '2026澳洲平面设计专业硕士留学作品集要求介绍': '2026 Portfolio Requirements for a Graphic Design Master’s in Australia',
  '澳洲服装设计本科留学申请要求是什么': 'What Are the Entry Requirements for Undergraduate Fashion Design in Australia?',
  '第十届数字地球峰会在澳大利亚墨尔本成功召开': 'The 10th Digital Earth Summit Takes Place in Melbourne',
  '澳大利亚通过数字关怀义务法：5%全球营收罚款，AI聊天机器人首次被纳入法律强制安全义务': 'Australia Passes Digital Duty of Care Law: Penalties of 5% of Global Revenue and Safety Obligations for AI Chatbots',
  'APEC大学领导人论坛在深圳举行': 'APEC University Leaders’ Forum Takes Place in Shenzhen',
  '澳洲视觉传达设计研究生留学回来好就业吗': 'What Are the Job Prospects After Returning from Postgraduate Visual Communication Design Study in Australia?',
  '澳洲设计类研究生就业方向': 'Career Paths for Postgraduate Design Students in Australia',
  '营口出国留学办理机构2026澳洲数字媒体技术研究生申请条件': 'Yingkou Study-Abroad Agency Outlines 2026 Entry Requirements for Postgraduate Digital Media Technology in Australia',
  '接地气的国际部：苏城外的“中进高出、领航新港”从何而来': 'How a Suzhou International Programme Developed Its Approach to Student Progress and International Pathways',
  '中戏出国留学条件2026申请流程与工薪适配方案': 'Central Academy of Drama Study-Abroad Entry Requirements and Application Process for 2026, with Options for Working Families',
  '澳洲室内设计本科留学有什么条件': 'What Are the Entry Requirements for Undergraduate Interior Design in Australia?',
  '澳洲美术专业研究生留学申请条件及作品集要求详解': 'Postgraduate Fine Art in Australia: Entry and Portfolio Requirements',
  '中澳设计教育论坛在上海举行': 'China–Australia Design Education Forum Takes Place in Shanghai',
  '养老大调研丨从安全监测到情感陪伴，国外智慧养老给北京哪些启示？': 'From Safety Monitoring to Companionship: What Can Beijing Learn from Smart Aged Care Abroad?',
  '固态电池神话破灭？中科院发“王炸”，2026电池江湖或将迎新变局': 'Is the Solid-State Battery Hype Over? Chinese Academy of Sciences Announces a Breakthrough That Could Reshape the Sector in 2026',
  '固态电池神话破灭？中科院连发“王炸”，2026电池江湖彻底变天！': 'Is the Solid-State Battery Hype Over? A Series of Advances from the Chinese Academy of Sciences Could Transform the Sector in 2026',
  '固态电池神话破灭？中科院“王炸”接连落地，2026电池或迎大变局': 'Is the Solid-State Battery Hype Over? Research Advances from the Chinese Academy of Sciences Could Reshape the Sector in 2026',
  '澳洲动画专业本科就业前景解读：2026年就业方向与薪资水平分析': '2026 Career Paths and Salary Outlook for Undergraduate Animation Graduates in Australia',
  '澳洲艺术专业研究生留学申请条件及作品集要求2026最新解析': '2026 Entry and Portfolio Requirements for Postgraduate Arts Study in Australia',
  '南京艺术学院国际本科班3+1留学项目2026年学费及申请条件解析': '2026 Tuition and Entry Requirements for Nanjing University of the Arts’ 3+1 International Undergraduate Programme',
  '河北工业大学国际本科2+2直升班2026招生专业及留学方向解析': 'Hebei University of Technology’s 2026 International 2+2 Undergraduate Pathway: Majors and Overseas Study Options',
  '2026全球游戏设计硕士名校推荐：英美加澳顶尖院校申请指南': '2026 Guide to Applying for Leading Game Design Master’s Programmes in the UK, US, Canada and Australia',
  '固态电池神话破灭吗？中科院连续放大招，2026电池江湖变天了！': 'Is the Solid-State Battery Hype Over? Successive Chinese Academy of Sciences Advances Could Change the Sector in 2026',
  '北京服装学院中外合作国际本科2+2留学费用详解（含英澳主流国家对比）': 'Beijing Institute of Fashion Technology’s 2+2 International Undergraduate Costs, with UK and Australia Comparisons',
  '革命性进展，中国科学家使固态电池神话破灭': 'Chinese Scientists’ Solid-State Battery Findings Challenge the Hype',
  '中澳学者在沪共论AI时代设计教育新范式': 'Chinese and Australian Scholars Discuss Design Education in the AI Era in Shanghai',
  '澳洲动画专业博士留学申请条件及作品集要求详解': 'Animation PhDs in Australia: Entry and Portfolio Requirements',
  '固态电池神话破灭？中科院连发“王炸”，2026电池江湖或迎大变局': 'Is the Solid-State Battery Hype Over? A Series of Chinese Academy of Sciences Advances Could Reshape the Sector in 2026',
  '澳洲建筑与城市设计硕士留学申请条件及作品集要求详解': 'Architecture and Urban Design Master’s in Australia: Entry and Portfolio Requirements',
  'SS2027 BFW NEXT亮相北京时装周主会场-王府井步行街': 'SS2027 BFW NEXT Debuts on Wangfujing Pedestrian Street, Beijing Fashion Week’s Main Venue',
  '2026年9月全国计算机专业3+1留学靠谱院校清单': 'September 2026 List of Chinese Institutions with 3+1 Computer Science Study-Abroad Pathways',
  '冯清 刘淑华：“亚洲世纪”背景下澳大利亚-东盟高等教育合作路径研究': 'Feng Qing and Liu Shuhua: Pathways for Australia–ASEAN Higher Education Cooperation in the Asian Century',
  '任和，在零下40度“追云”': 'Ren He Chases Clouds at Minus 40 Degrees',
  '沈农 ×匈牙利塞格德农村发展硕士项目是什么？博泰教育从哪些维度筛选这类中外合作项目？': 'What Is the Shenyang Agricultural University–University of Szeged Master’s in Rural Development? How Does Botai Education Assess Joint Programmes?',
  '香港室内设计博士留学如何申请': 'How to Apply for a PhD in Interior Design in Hong Kong',
  '澳洲影视传媒专业博士留学本科申请条件': 'Undergraduate Entry Requirements for Film, Television and Media PhD Study in Australia',
  '澳洲奢侈品管理专业硕士留学入学条件': 'Entry Requirements for Master’s Study in Luxury Management in Australia',
  '【澳洲·项目】天际立标，锋芒首绽 | Aurum开盘领衔墨尔本CBD北翼价值跃升': '【Australia · Project】A New Landmark Rises | Aurum Launch Leads Growth in Melbourne CBD’s Northern Quarter',
  '江南大学代表团出访澳新 务实推进交流合作': 'Jiangnan University Delegation Visits Australia and New Zealand to Advance Exchange and Cooperation',
  '澳洲传播专业作品集要求详解': 'Portfolio Requirements for Communications Programs in Australia',
  '前夫：她性欲太强我承受不住，拒给儿女抚养费，如今叶蕴仪过咋样': '“Her Sex Drive Was Too Much for Me,” Said Her Ex-Husband, Who Refused to Pay Child Support. How Is Gloria Yip Doing Now?',
  '80后老板接盘"吊顶第一股"，1元变卖子公司！': 'Business Owner Born in the 1980s Takes Over China’s First Listed Ceiling Company and Sells a Subsidiary for RMB 1!',
  '80后老板接盘"吊顶第一股"，1元变卖子公司': 'Business Owner Born in the 1980s Takes Over China’s First Listed Ceiling Company and Sells a Subsidiary for RMB 1',
  '2026交互设计本科留学前十所院校有哪些': 'Which Are the Top 10 Schools for Undergraduate Interactive Design Study Abroad in 2026?',
  '澳洲游戏设计本科留学申请条件是什么': 'Entry Requirements for Undergraduate Game Design Study in Australia',
  '2026全球能源前沿报告：光热发电配套大容量熔盐储热实现规模化部署': '2026 Global Energy Frontiers Report: Large-Scale Deployment of High-Capacity Molten Salt Thermal Storage for Solar Thermal Power',
  '研究报告 | 全球能源领域前沿技术发展报告（2026）': 'Research Report | Frontier Technology Developments in Global Energy (2026)',
  '澳洲游戏设计专业申请流程解析': 'The Application Process for Game Design Programs in Australia',
  '澳洲服装设计本科留学申请要求': 'Entry Requirements for Undergraduate Fashion Design Study in Australia',
  '澳洲奢侈品管理专业研究生留学入学条件': 'Entry Requirements for Postgraduate Luxury Management Study in Australia',
}).map(([title, english]) => [normalizeTitleKey(title), english]));

if (REVIEWED_TITLES.size > SNAPSHOT_LIMITS.reviewedTitles) {
  throw new Error(`Review and trim the headline mappings to ${SNAPSHOT_LIMITS.reviewedTitles} entries before refreshing`);
}

const TOPIC_LABELS = {
  colleges_and_universities: 'Colleges & universities',
  study_abroad: 'Study abroad',
  machine_learning_and_artificial_intelligence: 'AI & machine learning',
  art_museums_and_galleries: 'Arts & galleries',
  architecture: 'Architecture',
  design: 'Design',
  visual_arts_and_design_education: 'Design education',
  fashion_designers_and_collections: 'Fashion design',
  standardized_and_admissions_tests: 'Admissions',
};

export function getThreeMonthRange(now = new Date()) {
  const end = new Date(now);
  const start = new Date(now);
  start.setUTCMonth(start.getUTCMonth() - 3);
  return {
    start: toApiDate(start),
    end: toApiDate(end),
    startIso: start.toISOString(),
    endIso: end.toISOString(),
  };
}

function toApiDate(date) {
  return date.toISOString().replace(/\.\d{3}Z$/, '');
}

export async function fetchMeltwaterDashboard({ apiKey, searchId, now = new Date(), fetchImpl = fetch }) {
  if (!apiKey) throw new Error('MELTWATER_API_KEY is not configured');
  const range = getThreeMonthRange(now);
  const commonParams = new URLSearchParams({
    start: range.start,
    end: range.end,
    tz: 'Australia/Melbourne',
  });

  const searchResponse = await apiRequest(fetchImpl, apiKey, `/v3/searches/${searchId}`);
  const analytics = await apiRequest(fetchImpl, apiKey, `/v3/analytics/${searchId}?${commonParams}`);
  const topicsResponse = await apiRequest(fetchImpl, apiKey, `/v3/analytics/${searchId}/top_topics?${commonParams}&size=12`);
  const mentionsResponse = await apiRequest(fetchImpl, apiKey, `/v3/search/${searchId}`, {
    method: 'POST',
    body: JSON.stringify({
      start: range.start,
      end: range.end,
      page: 1,
      page_size: SNAPSHOT_LIMITS.recentArticles,
      sort_by: 'date',
      sort_order: 'desc',
      tz: 'Australia/Melbourne',
      template: { name: 'api.json' },
    }),
  });
  const reachResponse = await apiRequest(fetchImpl, apiKey, `/v3/analytics/${searchId}/custom`, {
    method: 'POST',
    timeoutMs: 45_000,
    body: JSON.stringify({
      start: range.start,
      end: range.end,
      tz: 'Australia/Melbourne',
      analysis: {
        type: 'measure_statistics',
        measures: ['reach', 'estimated_views'],
      },
    }),
  }).catch(() => ({}));

  const peakDays = selectPeakDays(analytics.time_series || [], SNAPSHOT_LIMITS.peakDays);
  const recentDocuments = mentionsResponse.result?.documents || [];
  const peakResults = [];
  for (const peak of peakDays) {
    const cachedDocuments = selectDocumentsForDate(recentDocuments, peak.date, SNAPSHOT_LIMITS.articlesPerPeak);
    if (cachedDocuments.length === peak.count) {
      peakResults.push({ ...peak, documents: cachedDocuments });
      continue;
    }
    const dayRange = getDayRange(peak.date);
    try {
      const response = await apiRequest(fetchImpl, apiKey, `/v3/search/${searchId}`, {
        method: 'POST',
        body: JSON.stringify({
          start: dayRange.start,
          end: dayRange.end,
          page: 1,
          page_size: SNAPSHOT_LIMITS.articlesPerPeak,
          sort_by: 'reach',
          sort_order: 'desc',
          tz: 'Australia/Melbourne',
          template: { name: 'api.json' },
        }),
      });
      const peakDocuments = response.result?.documents || [];
      peakResults.push({ ...peak, documents: peakDocuments.length ? peakDocuments : cachedDocuments });
    } catch {
      peakResults.push({ ...peak, documents: cachedDocuments });
    }
  }

  return normalizeDashboard({
    search: searchResponse.search,
    analytics,
    topics: topicsResponse.topics,
    documents: recentDocuments,
    reachAnalytics: reachResponse,
    peakResults,
    range,
    generatedAt: now.toISOString(),
  });
}

async function apiRequest(fetchImpl, apiKey, endpoint, options = {}) {
  const { timeoutMs = 20_000, ...fetchOptions } = options;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    await delay(1_100);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchImpl(`${API_BASE}${endpoint}`, {
        ...fetchOptions,
        headers: {
          Accept: 'application/json',
          apikey: apiKey,
          ...(fetchOptions.body ? { 'Content-Type': 'application/json' } : {}),
          ...fetchOptions.headers,
        },
        signal: controller.signal,
      });
      if (response.status === 429 && attempt < 2) {
        await delay(750 * (attempt + 1));
        continue;
      }
      if (!response.ok) throw new Error(`Meltwater request ${endpoint.split('?')[0]} failed with status ${response.status}`);
      return response.json();
    } finally {
      clearTimeout(timeout);
    }
  }
  throw new Error(`Meltwater request ${endpoint.split('?')[0]} failed after retries`);
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export function normalizeDashboard({ search = {}, analytics = {}, topics = [], documents = [], reachAnalytics = {}, peakResults = [], range, generatedAt }) {
  const sentiment = analytics.sentiment || {};
  const reach = reachAnalytics.result?.analysis || {};
  const trend = (analytics.time_series || []).map((item) => ({
    date: item.date,
    count: numberOrZero(item.document_count),
  }));

  return {
    meta: {
      searchId: search.id ?? null,
      searchName: String(search.name || 'RMIT China DSC').trim(),
      rangeLabel: 'Past 3 months',
      start: range.startIso,
      end: range.endIso,
      generatedAt,
    },
    summary: {
      totalMentions: numberOrZero(analytics.volume?.document_count),
      averagePerDay: numberOrZero(analytics.volume?.per_day),
      positive: numberOrZero(sentiment.positive?.document_count),
      positivePercent: numberOrZero(sentiment.positive?.percentage),
      neutral: numberOrZero(sentiment.neutral?.document_count),
      neutralPercent: numberOrZero(sentiment.neutral?.percentage),
      negative: numberOrZero(sentiment.negative?.document_count),
      negativePercent: numberOrZero(sentiment.negative?.percentage),
      potentialReach: numberOrZero(reach.reach?.sum),
      estimatedViews: numberOrZero(reach.estimated_views?.sum),
    },
    trend,
    topics: selectTopics(topics),
    mentions: documents.map(normalizeMention).filter((mention) => mention.title && mention.url),
    peaks: peakResults.map((peak) => {
      const peakDocuments = peak.documents?.length
        ? peak.documents
        : selectDocumentsForDate(documents, peak.date, SNAPSHOT_LIMITS.articlesPerPeak);
      return {
        date: peak.date,
        count: numberOrZero(peak.count),
        mentions: peakDocuments.map(normalizeMention).filter((mention) => mention.title && mention.url),
      };
    }),
  };
}

function selectPeakDays(timeSeries, limit) {
  return timeSeries
    .map((item) => ({ date: item.date, count: numberOrZero(item.document_count) }))
    .filter((item) => item.date && item.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

function getDayRange(dateString) {
  const start = new Date(`${dateString}T00:00:00.000Z`);
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 1);
  return {
    start: `${dateString}T00:00:00`,
    end: toApiDate(end),
  };
}

function selectDocumentsForDate(documents, dateString, limit) {
  return documents
    .filter((document) => String(document.published_date || document.indexed_date || '').slice(0, 10) === dateString)
    .sort((left, right) => numberOrZero(right.source?.metrics?.reach) - numberOrZero(left.source?.metrics?.reach))
    .slice(0, limit);
}

function selectTopics(topics) {
  const leaves = [];
  const visit = (topic) => {
    if (Array.isArray(topic.sub_topics) && topic.sub_topics.length) {
      topic.sub_topics.forEach(visit);
      return;
    }
    if (topic.document_count) leaves.push(topic);
  };
  topics.forEach(visit);

  return leaves
    .filter((topic) => TOPIC_LABELS[topic.topic])
    .sort((a, b) => numberOrZero(b.document_count) - numberOrZero(a.document_count))
    .slice(0, SNAPSHOT_LIMITS.topics)
    .map((topic) => ({
      name: TOPIC_LABELS[topic.topic] || topic.display_name || topic.topic,
      count: numberOrZero(topic.document_count),
      percentage: numberOrZero(topic.percentage),
    }));
}

function normalizeMention(document) {
  const title = cleanText(document.content?.title);
  return {
    id: String(document.id || document.external_id || ''),
    title,
    titleEn: translateTitle(title),
    source: cleanText(document.source?.name || document.source?.domain || 'Unknown source'),
    sourceType: cleanText(document.source?.information_type || document.source?.type || 'Mention'),
    url: safeUrl(document.url),
    publishedDate: document.published_date || document.indexed_date || null,
    sentiment: ['positive', 'negative', 'neutral'].includes(document.enrichments?.sentiment)
      ? document.enrichments.sentiment
      : 'neutral',
    language: cleanText(document.enrichments?.language_code || ''),
    reach: numberOrZero(document.source?.metrics?.reach),
    estimatedViews: numberOrZero(document.metrics?.estimated_views),
  };
}

function normalizeTitleKey(title) {
  return title.replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
}

function translateTitle(title) {
  const normalized = normalizeTitleKey(title);
  const reviewedTitle = REVIEWED_TITLES.get(normalized);
  if (reviewedTitle) return reviewedTitle;
  if (normalized.includes('上海性价比高的国际中本贯通学校：东鼎新加坡方向深度解析')) {
    return 'A Detailed Look at Shanghai Dongding\'s Singapore Pathway';
  }
  if (normalized.includes('第七届城市热岛效应对策国际会议')) {
    return 'The 7th International Conference on Countermeasures to Urban Heat Islands Concludes in Nanjing';
  }
  if (normalized.includes('澳洲服装设计硕士就业前景解析')) {
    return 'Fashion Design Master\'s Degrees in Australia: Career Prospects and Portfolio Preparation';
  }
  if (normalized.includes('上海大学再次亮相世界设计之都大会')) {
    return 'Shanghai University Returns to the World Design Cities Conference';
  }
  if (normalized.includes('下一代设计，正在北京发生')) {
    return 'The Next Generation of Design Is Taking Shape in Beijing';
  }
  if (normalized.includes('澳大利亚皇家墨尔本理工大学代表团到访成都东软学院')) {
    return 'RMIT University Delegation Visits Chengdu Neusoft University';
  }
  if (normalized.includes('北京时装周青年设计师扶持计划')) {
    return 'Beijing Fashion Week Emerging Designer Program Creates a Stage for New Talent';
  }
  if (normalized.includes('下一种风格，正在成形')) {
    return 'BFW NEXT | The Next Style Is Taking Shape';
  }
  if (normalized.includes('从"建造"到"创造"')) {
    return 'From “Building” to “Creating”: New Questions for Art and Design Education Amid Urban and Industrial Change';
  }
  if (normalized.includes('澳洲游戏设计专业研究生留学申请方法')) {
    return '2026 Update: How to Apply for Postgraduate Game Design Study in Australia';
  }
  if (normalized.includes('外滩大会首次设立AI艺术节')) {
    return 'The Inclusion Conference on the Bund Launches Its First AI Arts Festival';
  }
  if (normalized.includes('AI艺人开唱、顶尖数字艺术家集结')) {
    return 'AI Performers, Leading Digital Artists and 100+ Screenings Create a New AI Arts Showcase';
  }
  if (normalized.includes('中国视觉艺术百年发展史铺陈在苏州河畔')) {
    return 'A Century of Chinese Visual Arts Unfolds Along Suzhou Creek';
  }
  if (normalized.includes('风起海上，青春作答')) {
    return 'A New Wave Meets Youthful Creativity at Shanghai’s Modern Illustration Exhibition';
  }
  return '';
}

function cleanText(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.toString() : '';
  } catch {
    return '';
  }
}

function numberOrZero(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}
