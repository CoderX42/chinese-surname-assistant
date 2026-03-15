export interface SurnameData {
  id: string;
  surname: string;
  pinyin: string;
  rank: number;
  population: string;
  origin: {
    source: string;
    ancestor: string;
    story: string;
    dynasty: string;
  };
  occupation: {
    title: string;
    description: string;
    level: string;
  };
  identity: {
    status: string;
    region: string[];
    county: string;
    hall: string;
  };
  celebrities: Array<{
    name: string;
    dynasty: string;
    title: string;
    story: string;
  }>;
  culture: {
    idioms: string[];
    poems: string[];
    allusions: string[];
  };
  trivia: {
    distribution: string;
    percentage: string;
    facts: string[];
  };
}

export const surnamesData: Record<string, SurnameData> = {
  li: {
    id: "li",
    surname: "李",
    pinyin: "Lǐ",
    rank: 2,
    population: "约9500万",
    origin: {
      source: "嬴姓",
      ancestor: "李耳（老子）/ 理征",
      story: "李姓主要源自嬴姓。上古时期，皋陶之后理征因直谏得罪纣王被杀，其子理利贞逃至伊侯之墟，食李子充饥，遂改姓李。另一支源自老子李耳，其先祖为理官，后以官名为姓，演变为李。",
      dynasty: "商周时期"
    },
    occupation: {
      title: "理官",
      description: "掌管刑狱、司法的官员，负责审理案件、制定法律。在上古时期，理官是维护社会秩序的重要职位，需要具备公正、智慧的品格。",
      level: "高级官员"
    },
    identity: {
      status: "帝王之姓、士族大姓",
      region: ["河南", "陕西", "河北", "山东"],
      county: "陇西郡、赵郡",
      hall: "陇西堂"
    },
    celebrities: [
      {
        name: "李白",
        dynasty: "唐代",
        title: "诗仙",
        story: "李白，字太白，号青莲居士，唐代伟大的浪漫主义诗人。其诗风豪放飘逸，想象丰富，被后人誉为「诗仙」。代表作有《静夜思》《将进酒》等。"
      },
      {
        name: "李渊",
        dynasty: "唐代",
        title: "唐高祖",
        story: "李渊，字叔德，唐朝开国皇帝。隋末天下大乱时，李渊在晋阳起兵，攻占长安，建立唐朝，定都长安。"
      },
      {
        name: "李时珍",
        dynasty: "明代",
        title: "医药学家",
        story: "李时珍，字东璧，号濒湖，明代著名医药学家。历时27年编成《本草纲目》，收录药物1892种，是中国古代药物学的集大成之作。"
      }
    ],
    culture: {
      idioms: ["李代桃僵", "投桃报李", "桃李满天下"],
      poems: ["李白乘舟将欲行，忽闻岸上踏歌声", "李杜文章在，光焰万丈长"],
      allusions: ["老子出关", "桃李不言，下自成蹊"]
    },
    trivia: {
      distribution: "遍布全国，以华北、华东地区最为集中",
      percentage: "约占中国人口的7.9%",
      facts: [
        "李姓是唐朝国姓，唐代皇帝均姓李",
        "李姓在韩国也是大姓，拼写为「이」或「리」",
        "李姓全球人口超过1亿，是世界第一大姓"
      ]
    }
  },
  wang: {
    id: "wang",
    surname: "王",
    pinyin: "Wáng",
    rank: 1,
    population: "约1.015亿",
    origin: {
      source: "姬姓",
      ancestor: "周灵王太子晋",
      story: "王姓主要源自姬姓。东周时期，周灵王太子晋因直谏被废为庶人，其子宗敬仍在朝中任职司徒，时人因其是王族后代，称其为「王家」，其后遂以王为姓。另有源自子姓、妫姓等支系。",
      dynasty: "东周时期"
    },
    occupation: {
      title: "王族后裔",
      description: "王姓祖先多为周朝王室成员，担任司徒、司马等重要官职，掌管国家政务、军事。作为王族，他们享有崇高的社会地位。",
      level: "王室贵族"
    },
    identity: {
      status: "王室之姓、天下第一姓",
      region: ["山东", "河南", "河北", "山西"],
      county: "太原郡、琅琊郡",
      hall: "三槐堂"
    },
    celebrities: [
      {
        name: "王羲之",
        dynasty: "东晋",
        title: "书圣",
        story: "王羲之，字逸少，东晋著名书法家。其书法兼善隶、草、楷、行各体，精研体势，心摹手追，广采众长，备精诸体，被后人尊为「书圣」。代表作《兰亭序》被誉为「天下第一行书」。"
      },
      {
        name: "王安石",
        dynasty: "北宋",
        title: "政治家、文学家",
        story: "王安石，字介甫，号半山，北宋著名政治家、文学家、思想家。主持「王安石变法」，是北宋中期重要的改革家。文学上为「唐宋八大家」之一。"
      },
      {
        name: "王阳明",
        dynasty: "明代",
        title: "心学大师",
        story: "王阳明，名守仁，字伯安，明代著名思想家、文学家、军事家。创立「阳明心学」，提出「知行合一」「致良知」等重要哲学思想，影响深远。"
      }
    ],
    culture: {
      idioms: ["王侯将相", "称王称霸", "王婆卖瓜"],
      poems: ["王师北定中原日，家祭无忘告乃翁", "旧时王谢堂前燕，飞入寻常百姓家"],
      allusions: ["卧冰求鲤", "东床快婿"]
    },
    trivia: {
      distribution: "遍布全国，以北方地区最为集中",
      percentage: "约占中国人口的7.2%",
      facts: [
        "王姓是中国第一大姓",
        "历史上王姓称帝者达14人",
        "王姓有「天下第一王」之称"
      ]
    }
  },
  zhang: {
    id: "zhang",
    surname: "张",
    pinyin: "Zhāng",
    rank: 3,
    population: "约8750万",
    origin: {
      source: "姬姓",
      ancestor: "张挥",
      story: "张姓源自姬姓，始祖为张挥。相传黄帝之孙张挥发明弓箭，被任命为弓正（掌管弓箭的官职），赐姓张，取「张弓」之意。另一支源自晋国大夫解张，其后以张为姓。",
      dynasty: "黄帝时期"
    },
    occupation: {
      title: "弓正",
      description: "掌管弓箭制造的官员，负责武器生产。在冷兵器时代，弓箭是重要的远程武器，弓正是技术精湛的手工业者，地位重要。",
      level: "技术官员"
    },
    identity: {
      status: "武将世家、道教大姓",
      region: ["河南", "山东", "河北", "四川"],
      county: "清河郡、南阳郡",
      hall: "百忍堂"
    },
    celebrities: [
      {
        name: "张良",
        dynasty: "西汉",
        title: "谋圣",
        story: "张良，字子房，西汉开国功臣，与韩信、萧何并称「汉初三杰」。精通兵法，足智多谋，被刘邦誉为「运筹帷幄之中，决胜千里之外」。"
      },
      {
        name: "张衡",
        dynasty: "东汉",
        title: "科学家",
        story: "张衡，字平子，东汉著名科学家、文学家。发明地动仪、浑天仪，是中国古代伟大的科学家。文学上代表作有《二京赋》《归田赋》等。"
      },
      {
        name: "张仲景",
        dynasty: "东汉",
        title: "医圣",
        story: "张仲景，名机，字仲景，东汉著名医学家。著有《伤寒杂病论》，确立了中医辨证论治的基本原则，被后人尊为「医圣」。"
      }
    ],
    culture: {
      idioms: ["张冠李戴", "明目张胆", "张灯结彩"],
      poems: ["张飞胡，邓艾吃", "张良未遇韩信贫"],
      allusions: ["张良拾履", "张敞画眉"]
    },
    trivia: {
      distribution: "遍布全国，以华北、华东地区最为集中",
      percentage: "约占中国人口的6.8%",
      facts: [
        "张姓是道教创始人张道陵的姓氏",
        "张姓在神话传说中地位崇高，如玉皇大帝姓张",
        "张姓历代多出武将"
      ]
    }
  },
  liu: {
    id: "liu",
    surname: "刘",
    pinyin: "Liú",
    rank: 4,
    population: "约7200万",
    origin: {
      source: "祁姓",
      ancestor: "刘累",
      story: "刘姓源自祁姓，始祖为刘累。相传刘累是尧的后裔，善于驯龙，被夏朝君主孔甲赐姓御龙氏。后来刘累隐居鲁山，其后人以刘为姓。另一支源自周朝刘国。",
      dynasty: "夏朝"
    },
    occupation: {
      title: "御龙氏",
      description: "掌管驯养龙（可能是鳄鱼或大型爬行动物）的官员，是上古时期特殊的技术职位，需要特殊的技能和勇气。",
      level: "特殊技术官"
    },
    identity: {
      status: "帝王之姓、皇族大姓",
      region: ["河南", "河北", "山东", "湖南"],
      county: "彭城郡、中山郡",
      hall: "彭城堂"
    },
    celebrities: [
      {
        name: "刘邦",
        dynasty: "西汉",
        title: "汉高祖",
        story: "刘邦，字季，西汉开国皇帝。秦末起兵反秦，击败项羽，建立汉朝，定都长安。刘邦出身平民，是中国历史上著名的平民皇帝。"
      },
      {
        name: "刘备",
        dynasty: "三国",
        title: "昭烈皇帝",
        story: "刘备，字玄德，三国时期蜀汉开国皇帝。以仁德著称，与关羽、张飞桃园结义，三顾茅庐请诸葛亮出山，建立蜀汉政权。"
      },
      {
        name: "刘彻",
        dynasty: "西汉",
        title: "汉武帝",
        story: "刘彻，西汉第七位皇帝，在位54年。推行推恩令，独尊儒术，开拓疆域，派张骞出使西域，是西汉最杰出的皇帝之一。"
      }
    ],
    culture: {
      idioms: ["刘郎才气", "刘毅答诏", "刘宠一钱"],
      poems: ["刘备吞吴败，曹丕称帝归", "刘项原来不读书"],
      allusions: ["三顾茅庐", "桃园结义"]
    },
    trivia: {
      distribution: "遍布全国，以北方地区最为集中",
      percentage: "约占中国人口的5.4%",
      facts: [
        "刘姓是汉朝国姓，统治中国400余年",
        "刘姓是中国历史上称帝人数最多的姓氏",
        "刘姓在《百家姓》中排名第252位，但实际人口众多"
      ]
    }
  },
  chen: {
    id: "chen",
    surname: "陈",
    pinyin: "Chén",
    rank: 5,
    population: "约6300万",
    origin: {
      source: "妫姓",
      ancestor: "陈胡公",
      story: "陈姓源自妫姓，始祖为陈胡公（妫满）。周武王灭商后，追封舜帝后裔妫满于陈地（今河南淮阳），建立陈国，其后以国为姓。陈姓是舜帝的后裔。",
      dynasty: "西周"
    },
    occupation: {
      title: "诸侯国君",
      description: "陈姓祖先为陈国国君，掌管一方土地和人民，是周朝的重要诸侯。作为舜帝后裔，享有特殊的政治地位。",
      level: "诸侯国君"
    },
    identity: {
      status: "舜帝后裔、南方大姓",
      region: ["广东", "福建", "浙江", "台湾"],
      county: "颍川郡、汝南郡",
      hall: "颍川堂"
    },
    celebrities: [
      {
        name: "陈胜",
        dynasty: "秦末",
        title: "农民起义领袖",
        story: "陈胜，字涉，秦末农民起义领袖。与吴广在大泽乡发动起义，提出「王侯将相宁有种乎」的口号，是中国历史上第一次大规模农民起义。"
      },
      {
        name: "陈寿",
        dynasty: "西晋",
        title: "史学家",
        story: "陈寿，字承祚，西晋著名史学家。著有《三国志》，记载魏、蜀、吴三国的历史，是「前四史」之一，与《史记》《汉书》《后汉书》并列。"
      },
      {
        name: "陈独秀",
        dynasty: "近代",
        title: "革命家",
        story: "陈独秀，字仲甫，新文化运动领袖，中国共产党创始人之一。创办《新青年》杂志，倡导民主与科学，对中国近代思想解放运动产生深远影响。"
      }
    ],
    culture: {
      idioms: ["陈陈相因", "陈词滥调", "推陈出新"],
      poems: ["陈王昔时宴平乐，斗酒十千恣欢谑", "陈侯立身何坦荡"],
      allusions: ["陈平分肉", "陈雷胶漆"]
    },
    trivia: {
      distribution: "以南方地区最为集中，特别是广东、福建",
      percentage: "约占中国人口的4.5%",
      facts: [
        "陈姓是南方第一大姓",
        "陈姓在海外华人中分布广泛",
        "陈姓是舜帝的后裔，血统高贵"
      ]
    }
  },
  yang: {
    id: "yang",
    surname: "杨",
    pinyin: "Yáng",
    rank: 6,
    population: "约4620万",
    origin: {
      source: "姬姓",
      ancestor: "杨伯侨",
      story: "杨姓源自姬姓，始祖为杨伯侨。周宣王之子尚父被封于杨邑（今山西洪洞），建立杨国，其后以国为姓。另一支源自晋武公之子伯侨，被晋献公封于杨地。",
      dynasty: "西周"
    },
    occupation: {
      title: "诸侯国君",
      description: "杨姓祖先为杨国国君，掌管一方土地和人民。作为周王室后裔，享有崇高的政治地位和社会声望。",
      level: "诸侯国君"
    },
    identity: {
      status: "王室后裔、北方大姓",
      region: ["四川", "云南", "贵州", "河南"],
      county: "弘农郡、天水郡",
      hall: "四知堂"
    },
    celebrities: [
      {
        name: "杨坚",
        dynasty: "隋朝",
        title: "隋文帝",
        story: "杨坚，隋朝开国皇帝，统一南北朝，结束近300年的分裂局面。创立三省六部制、科举制等制度，对后世影响深远。"
      },
      {
        name: "杨贵妃",
        dynasty: "唐代",
        title: "贵妃",
        story: "杨贵妃，名玉环，唐玄宗李隆基的贵妃，中国古代四大美女之一。精通音律，擅长歌舞，与唐玄宗的爱情故事广为流传。"
      },
      {
        name: "杨业",
        dynasty: "北宋",
        title: "名将",
        story: "杨业，北宋名将，抗辽英雄。与儿子杨延昭等镇守边疆，抗击辽军，被称为「杨家将」，其忠勇事迹广为流传。"
      }
    ],
    culture: {
      idioms: ["杨柳依依", "杨花水性", "百步穿杨"],
      poems: ["杨家有女初长成，养在深闺人未识", "杨柳岸，晓风残月"],
      allusions: ["杨震四知", "羊续悬鱼"]
    },
    trivia: {
      distribution: "以西南地区最为集中",
      percentage: "约占中国人口的3.1%",
      facts: [
        "杨姓是隋朝国姓",
        "杨姓在西南地区分布广泛",
        "杨姓历代多出武将"
      ]
    }
  },
  zhao: {
    id: "zhao",
    surname: "赵",
    pinyin: "Zhào",
    rank: 8,
    population: "约2860万",
    origin: {
      source: "嬴姓",
      ancestor: "造父",
      story: "赵姓源自嬴姓，始祖为造父。造父是周穆王的御者（驾车人），因驾车有功，被封于赵城（今山西洪洞），其后以赵为姓。赵姓是嬴姓十四氏之一。",
      dynasty: "西周"
    },
    occupation: {
      title: "御者",
      description: "为王室驾车的专职人员，需要高超的驾车技术和对马匹的了解。在古代，御者是重要的技术职位，造父因驾车技术精湛而受封。",
      level: "技术官员"
    },
    identity: {
      status: "帝王之姓、北方大姓",
      region: ["河南", "河北", "山东", "山西"],
      county: "天水郡、涿郡",
      hall: "天水堂"
    },
    celebrities: [
      {
        name: "赵匡胤",
        dynasty: "北宋",
        title: "宋太祖",
        story: "赵匡胤，北宋开国皇帝。通过陈桥兵变黄袍加身，建立宋朝，定都开封。推行「杯酒释兵权」，加强中央集权。"
      },
      {
        name: "赵云",
        dynasty: "三国",
        title: "常胜将军",
        story: "赵云，字子龙，三国时期蜀汉名将。以勇猛善战、忠肝义胆著称，长坂坡单骑救主，七进七出，被誉为「常胜将军」。"
      },
      {
        name: "赵孟頫",
        dynasty: "元代",
        title: "书画家",
        story: "赵孟頫，字子昂，元代著名书画家、文学家。精通书法、绘画，创立「赵体」书法，与欧阳询、颜真卿、柳公权并称「楷书四大家」。"
      }
    ],
    culture: {
      idioms: ["赵钱孙李", "完璧归赵", "围魏救赵"],
      poems: ["赵客缦胡缨，吴钩霜雪明", "燕赵多慷慨悲歌之士"],
      allusions: ["完璧归赵", "纸上谈兵"]
    },
    trivia: {
      distribution: "以北方地区最为集中",
      percentage: "约占中国人口的2.3%",
      facts: [
        "赵姓是宋朝国姓",
        "赵姓在《百家姓》中排名第一",
        "赵姓是嬴姓十四氏之一"
      ]
    }
  },
  zhou: {
    id: "zhou",
    surname: "周",
    pinyin: "Zhōu",
    rank: 10,
    population: "约2520万",
    origin: {
      source: "姬姓",
      ancestor: "周文王/周武王",
      story: "周姓源自姬姓，始祖为周文王姬昌。周朝灭亡后，周王室后裔以周为姓。另一支源自周公旦之后。周姓是周朝王室的直系后裔。",
      dynasty: "周朝"
    },
    occupation: {
      title: "王室成员",
      description: "周姓祖先为周朝王室成员，担任天子、诸侯等重要职位，掌管国家最高权力。作为王室后裔，享有最崇高的社会地位。",
      level: "王室贵族"
    },
    identity: {
      status: "王室之姓、文化大姓",
      region: ["湖南", "江苏", "四川", "湖北"],
      county: "汝南郡、庐江郡",
      hall: "汝南堂"
    },
    celebrities: [
      {
        name: "周瑜",
        dynasty: "三国",
        title: "大都督",
        story: "周瑜，字公瑾，三国时期东吴名将。精通音律，容貌俊美，赤壁之战中大败曹操，是东吴的重要军事统帅。"
      },
      {
        name: "周敦颐",
        dynasty: "北宋",
        title: "理学家",
        story: "周敦颐，字茂叔，北宋著名理学家。创立「濂学」，是宋明理学的开山鼻祖。代表作《爱莲说》流传千古。"
      },
      {
        name: "周恩来",
        dynasty: "现代",
        title: "总理",
        story: "周恩来，字翔宇，中国共产党和中华人民共和国主要领导人之一，曾任国务院总理。以其卓越的外交才能和为人民服务的精神深受人民爱戴。"
      }
    ],
    culture: {
      idioms: ["周而复始", "周公吐哺", "周游列国"],
      poems: ["周公恐惧流言日，王莽谦恭未篡时", "周郎赤壁"],
      allusions: ["周公吐哺", "曲有误周郎顾"]
    },
    trivia: {
      distribution: "以长江流域最为集中",
      percentage: "约占中国人口的1.9%",
      facts: [
        "周姓是周朝王室后裔",
        "周姓在《百家姓》中排名第五",
        "周姓历代多出文化名人"
      ]
    }
  },
  wu: {
    id: "wu",
    surname: "吴",
    pinyin: "Wú",
    rank: 9,
    population: "约2780万",
    origin: {
      source: "姬姓",
      ancestor: "泰伯/仲雍",
      story: "吴姓源自姬姓，始祖为泰伯、仲雍。周太王之子泰伯、仲雍为让位给弟弟季历（周文王之父），远奔江南，建立吴国，其后以吴为姓。",
      dynasty: "西周"
    },
    occupation: {
      title: "诸侯国君",
      description: "吴姓祖先为吴国国君，掌管江南地区。作为周王室后裔，在江南地区建立了强大的吴国，享有崇高的政治地位。",
      level: "诸侯国君"
    },
    identity: {
      status: "江南大姓、王室后裔",
      region: ["江苏", "浙江", "福建", "广东"],
      county: "延陵郡、吴郡",
      hall: "延陵堂"
    },
    celebrities: [
      {
        name: "吴起",
        dynasty: "战国",
        title: "军事家",
        story: "吴起，战国著名军事家、政治家。与孙子并称「孙吴」，著有《吴子兵法》。曾在鲁国、魏国、楚国任职，是战国时期的杰出军事家。"
      },
      {
        name: "吴道子",
        dynasty: "唐代",
        title: "画圣",
        story: "吴道子，唐代著名画家，被后人尊为「画圣」。擅长人物画，笔势雄壮，衣带飘举，有「吴带当风」之誉。"
      },
      {
        name: "吴承恩",
        dynasty: "明代",
        title: "文学家",
        story: "吴承恩，字汝忠，明代著名小说家。著有《西游记》，是中国四大名著之一，对后世文学影响深远。"
      }
    ],
    culture: {
      idioms: ["吴牛喘月", "吴下阿蒙", "吴头楚尾"],
      poems: ["吴宫花草埋幽径，晋代衣冠成古丘", "吴楚东南坼，乾坤日夜浮"],
      allusions: ["泰伯让国", "吴下阿蒙"]
    },
    trivia: {
      distribution: "以江南地区最为集中",
      percentage: "约占中国人口的2.1%",
      facts: [
        "吴姓是江南地区大姓",
        "吴姓在海外华人中分布广泛",
        "吴姓是周王室后裔"
      ]
    }
  },
  huang: {
    id: "huang",
    surname: "黄",
    pinyin: "Huáng",
    rank: 7,
    population: "约3370万",
    origin: {
      source: "嬴姓",
      ancestor: "伯益/陆终",
      story: "黄姓源自嬴姓，始祖为伯益后裔。东夷部落首领伯益的后裔被封于黄国（今河南潢川），其后以黄为姓。另一支源自陆终之后。黄姓是上古八大姓之一的后裔。",
      dynasty: "商周时期"
    },
    occupation: {
      title: "诸侯国君",
      description: "黄姓祖先为黄国国君，掌管一方土地和人民。作为东夷部落首领的后裔，在淮河地区建立了黄国，享有重要的政治地位。",
      level: "诸侯国君"
    },
    identity: {
      status: "南方大姓、古国之姓",
      region: ["广东", "福建", "广西", "湖南"],
      county: "江夏郡、会稽郡",
      hall: "江夏堂"
    },
    celebrities: [
      {
        name: "黄石公",
        dynasty: "秦末",
        title: "隐士",
        story: "黄石公，秦末隐士，相传为张良之师。曾让张良拾履，传授《太公兵法》，对张良成为「谋圣」起到关键作用。"
      },
      {
        name: "黄忠",
        dynasty: "三国",
        title: "五虎上将",
        story: "黄忠，字汉升，三国时期蜀汉名将，「五虎上将」之一。以老当益壮、箭术精湛著称，定军山斩夏侯渊，威名远扬。"
      },
      {
        name: "黄庭坚",
        dynasty: "北宋",
        title: "书法家",
        story: "黄庭坚，字鲁直，号山谷道人，北宋著名书法家、文学家。「宋四家」之一，与苏轼、米芾、蔡襄齐名。书法自成一格，影响深远。"
      }
    ],
    culture: {
      idioms: ["黄粱一梦", "黄袍加身", "飞黄腾达"],
      poems: ["黄河远上白云间，一片孤城万仞山", "黄鹤一去不复返，白云千载空悠悠"],
      allusions: ["黄石公授书", "黄粱美梦"]
    },
    trivia: {
      distribution: "以南方地区最为集中，特别是广东、福建",
      percentage: "约占中国人口的2.5%",
      facts: [
        "黄姓是南方大姓",
        "黄姓在海外华人中分布广泛",
        "黄姓是上古八大姓之一的后裔"
      ]
    }
  }
};

// 姓氏列表（用于快速查找）
export const surnameList = Object.values(surnamesData);

// 根据姓氏查找数据
export function getSurnameData(surname: string): SurnameData | null {
  // 直接匹配
  if (surnamesData[surname]) {
    return surnamesData[surname];
  }
  
  // 尝试匹配带"姓"的情况
  const cleanSurname = surname.replace(/姓$/, '');
  if (surnamesData[cleanSurname]) {
    return surnamesData[cleanSurname];
  }
  
  // 遍历查找
  for (const key in surnamesData) {
    const data = surnamesData[key];
    if (data.surname === surname || data.surname === cleanSurname) {
      return data;
    }
  }
  
  return null;
}

// 获取所有姓氏名称
export function getAllSurnames(): string[] {
  return Object.values(surnamesData).map(d => d.surname);
}

// 获取热门姓氏
export function getHotSurnames(): string[] {
  return ['李', '王', '张', '刘', '陈', '杨', '黄', '赵', '周', '吴'];
}

export default surnamesData;
