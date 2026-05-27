export const demoData = {
  home: {
    heroTags: ['回纳前准备', '护理流程陪伴', '家属可共用'],
    title: '肠归有期',
    heroTitle: '肠归有期·陪你从造口到回纳',
    heroSupportText: '把回纳倒计时、康复训练、照护指引和陪伴支持放进同一条安心路径。',
    heroImage: '/static/med-3d-4.jpg',
    heroLogo: '/static/logo-v2.png',
    subtitle: '临时造口患者回纳前肠道康复与全周期照护小程序',
    description:
      '把回纳倒计时、今日康复任务、不适处理和陪伴支持放在清晰路径里，帮助患者更安心地完成回纳前准备。',
    focusCard: {
      title: '今日康复任务',
      desc: '优先完成当天训练与记录，帮助护理团队更清楚地了解恢复节律。'
    },
    countdown: {
      label: '距离预计回纳日',
      days: 18,
      progress: 16,
      note: '再坚持 18 天，我们一起迎接轻松一点的日子。',
      progressNote: '已完成回纳准备 16%'
    },
    quickStats: [
      { label: '今日待完成', value: '2 项' },
      { label: '今日已记录', value: '1 次' },
      { label: '家属协助', value: '1 项' }
    ],
    quickLinks: [
      {
        title: '灌洗指导',
        icon: '/static/quick/irrigation.svg',
        path: '/pages/plan-irrigation/index'
      },
      {
        title: '饮食与养生',
        icon: '/static/quick/diet.svg',
        path: '/pages/risk/index?tab=饮食建议'
      },
      {
        title: '视频科普',
        icon: '/static/quick/video.svg',
        path: '/pages/video/index'
      },
      {
        title: '安全指引',
        icon: '/static/quick/risk.svg',
        path: '/pages/risk/index'
      }
    ],
    mainEntrances: [
      {
        label: '今天要做什么',
        title: '进入训练计划',
        desc: '查看阶段任务、记录排便情况并完成今日打卡。',
        path: '/pages/plan/index'
      },
      {
        label: '陪伴支持',
        title: '查看回纳准备',
        desc: '跟随倒计时清单准备术前检查、住院物品和情绪支持。',
        path: '/pages/support/index'
      }
    ],
    roleCards: [
      {
        title: '患者现在需要做什么',
        desc: '按阶段完成训练、记录排便与饮食，遇到异常先查看就医边界。',
        action: '查看患者流程'
      },
      {
        title: '家属现在可以帮什么',
        desc: '协助准备术前资料、住院用品，并帮助记录每日状态变化。',
        action: '查看家属协助'
      }
    ],
    workflow: [
      '患者每日查看阶段任务与饮食重点',
      '护士审核训练内容和执行边界',
      '异常情况按就医指征及时转诊处理'
    ],
    familyTips: [
      '帮患者核对术前检查单与住院用品',
      '协助记录排便、饮食和皮肤变化',
      '遇到异常时先看“必须就医”边界，再及时陪同就诊'
    ],
    urgentBoundary:
      '如出现持续腹痛、明显出血、造口颜色异常加深、无法排出或全身不适，请及时就医。'
  },
  plan: {
    summary: {
      title: '回纳期肠道康复训练计划',
      desc: '按阶段展示训练、记录与家属配合流程，模拟回纳前肠道康复路径。',
      safe: ''
    },
    reviewFlow: {
      title: '执行前确认',
      steps: [
        '先了解灌洗与远端喂养的准备内容和操作顺序',
        '确认今天是否适合进入当前阶段训练',
        '训练后同步记录排便与耐受情况，便于观察恢复节律'
      ],
      status: [
        { label: '准备说明', value: '已阅读' },
        { label: '今日状态', value: '待确认' },
        { label: '本周耐受记录', value: '6 天' }
      ]
    },
    careTips: [
      {
        title: '灌洗指导',
        desc: '标准化清单展示准备、执行和观察环节，强调先宣教、后执行。',
        action: '查看灌洗指导',
        path: '/pages/plan-irrigation/index'
      },
      {
        title: '远端喂养训练',
        desc: '针对适用患者按阶段推进，突出适用条件确认和耐受观察。',
        action: '查看训练重点',
        path: '/pages/plan-feeding/index'
      },
      {
        title: '底盘贴贴与皮肤护理',
        desc: '结合双人协作护理实景，拆解清洁、保护和贴合三个关键环节。',
        action: '查看实操步骤',
        path: '/pages/plan-care/index'
      }
    ],
    flowTabs: ['今日任务', '记录排便', '家属协助'],
    functionEntries: [
      {
        title: '今日任务',
        desc: '查看当前阶段任务、完成打卡并跟踪训练进度。',
        path: '/pages/plan-task/index'
      },
      {
        title: '记录排便',
        desc: '按天记录排便次数、性状和不适，并联动康复图表。',
        path: '/pages/plan-record/index'
      },
      {
        title: '家属协助',
        desc: '查看家属每日可协助事项和陪伴建议。',
        path: '/pages/plan-family/index'
      }
    ],
    stages: [
      {
        key: 'week1',
        label: '术后 1 周',
        badge: '建立耐受',
        progress: 34,
        tasks: [
          {
            title: '灌洗流程宣教',
            desc: '了解物品准备、卫生要求与操作顺序，先完成护理宣教再进入执行环节。',
            done: true
          },
          {
            title: '远端喂养开始前确认',
            desc: '闭袢式造口患者由护士确认适用条件后，再进入训练计划。',
            done: false
          },
          {
            title: '每日排便记录',
            desc: '记录次数、性状与不适感受，形成基础恢复档案。',
            done: false
          }
        ]
      },
      {
        key: 'week2',
        label: '术后 2 周',
        badge: '逐步训练',
        progress: 52,
        tasks: [
          {
            title: '标准化灌洗指导',
            desc: '以分步清单复核准备、执行与观察要点，帮助患者和家属按顺序理解。',
            done: false
          },
          {
            title: '远端肠道喂养训练',
            desc: '按护理流程逐步适应，关注腹胀、排便与耐受情况变化。',
            done: false
          },
          {
            title: '功能记录复盘',
            desc: '结合饮食与排便日志，观察节律是否逐渐稳定。',
            done: false
          }
        ]
      },
      {
        key: 'month1',
        label: '术后 1 月',
        badge: '功能巩固',
        progress: 71,
        tasks: [
          {
            title: '回纳前训练巩固',
            desc: '强化肠道训练规律性，帮助护理团队评估准备度。',
            done: false
          },
          {
            title: '排便反应观察',
            desc: '持续记录排便紧迫感、控便感与节律恢复情况。',
            done: false
          },
          {
            title: '术前饮食过渡',
            desc: '配合饮食清单逐步调整，避免腹泻与梗阻风险。',
            done: false
          }
        ]
      },
      {
        key: 'preop',
        label: '回纳前',
        badge: '术前准备',
        progress: 88,
        tasks: [
          {
            title: '术前准备清单',
            desc: '核对检查、饮食准备、住院物品与宣教要点。',
            done: true
          },
          {
            title: '护理边界再次确认',
            desc: '对不适、异常分泌物或明显疼痛及时回院，不做居家自行判断。',
            done: false
          },
          {
            title: '术后康复规划预览',
            desc: '提前了解回纳后早期恢复路径，降低未知带来的焦虑感。',
            done: false
          }
        ]
      }
    ],
    bowelRecord: [
      { day: '周一', frequency: '1 次', texture: '偏稀', discomfort: '轻微腹胀', score: 38 },
      { day: '周二', frequency: '2 次', texture: '较成形', discomfort: '无明显', score: 46 },
      { day: '周三', frequency: '2 次', texture: '偏稀', discomfort: '轻微便急', score: 42 },
      { day: '周四', frequency: '2 次', texture: '较成形', discomfort: '无明显', score: 58 },
      { day: '周五', frequency: '3 次', texture: '成形', discomfort: '无明显', score: 64 },
      { day: '周六', frequency: '2 次', texture: '成形', discomfort: '无明显', score: 70 }
    ],
    bowelForm: {
      frequencyOptions: ['0 次', '1 次', '2 次', '3 次', '4 次及以上'],
      textureOptions: ['稀水样', '偏稀', '较成形', '成形', '偏干'],
      discomfortOptions: ['无明显', '轻微腹胀', '轻微便急', '腹胀明显']
    },
    familyAssist: [
      { title: '协助准备训练用品并核对护士宣教内容', done: true },
      { title: '帮助记录每日排便与饮食变化', done: false },
      { title: '如出现异常，优先陪同查看就医边界并联系医院', done: false }
    ],
    records: [
      { label: '本周记录天数', value: '6 / 7 天' },
      { label: '训练完成率', value: '82%' },
      { label: '护士复核状态', value: '本周已更新' },
      { label: '家属协助记录', value: '可查看' }
    ],
    milestones: [
      '完成本阶段训练后，护理团队复核执行耐受情况',
      '排便记录与饮食记录同步复盘，便于观察节律恢复',
      '回纳前一周重点查看准备清单与异常就医边界'
    ],
    chart: [
      { label: '周一', value: 38 },
      { label: '周二', value: 46 },
      { label: '周三', value: 42 },
      { label: '周四', value: 58 },
      { label: '周五', value: 64 },
      { label: '周六', value: 70 }
    ],
    media: {
      title: '造口护理与灌洗教学区',
      desc: '用实景照片替代抽象描述，让患者和家属先看懂护理场景，再进入步骤学习。',
      image: '/static/med-3d-2.jpg',
      mode: 'aspectFill'
    },
    irrigationDetail: {
      title: '灌洗指导',
      intro: '按标准化护理路径展示准备、执行与观察步骤，适合作为患者与家属宣教页面。',
      image: '/static/2.jpg',
      imageNote: '实景图用于展示灌洗教学场景，帮助理解操作前准备与体位示意。',
      sections: [
        {
          title: '物品准备',
          items: ['灌洗袋与连接管', '温水与量杯', '一次性手套', '清洁纸巾与记录表']
        },
        {
          title: '执行顺序',
          items: ['先核对今日状态与护理宣教', '按步骤连接物品并保持清洁', '执行后观察排出与耐受情况']
        },
        {
          title: '观察重点',
          items: ['腹胀是否明显', '排出是否顺畅', '是否出现疼痛或异常不适']
        }
      ],
      teachingPoints: [
        '先看清物品摆放和患者体位，再按顺序理解每一步操作',
        '看图时重点留意清洁、贴合和观察三个动作，不需要先记复杂术语',
        '如家属陪同学习，可一起对照图片核对物品准备是否齐全'
      ],
      teachingImages: [
        '/static/fangzaokou/28_0.jpg',
        '/static/fangzaokou/28_1.jpg',
        '/static/fangzaokou/28_2.jpg',
        '/static/fangzaokou/28_3.jpg',
        '/static/fangzaokou/28_4.jpg'
      ],
      checkOptions: ['已完成宣教', '已核对物品', '已记录观察重点'],
      reminder: '如出现明显腹痛、持续不适或异常情况，应暂停并及时联系医院。'
    },
    feedingDetail: {
      title: '远端喂养训练',
      intro: '展示远端喂养训练的适用确认、宣教重点与耐受观察流程。',
      image: '/static/2.jpg',
      imageNote: '先用实景图理解护理协作场景，再进入适用确认和耐受观察。',
      sections: [
        {
          title: '开始前确认',
          items: ['是否属于闭袢式造口', '是否已完成护士适用性评估', '今日整体状态是否平稳']
        },
        {
          title: '训练重点',
          items: ['按阶段少量开始', '家属协助记录反应', '避免自行加量或跳步']
        },
        {
          title: '耐受观察',
          items: ['腹胀腹痛变化', '排便节律变化', '是否出现明显不适或焦虑']
        }
      ],
      suitabilityOptions: ['闭袢式造口', '已完成护士适用性评估', '今日状态平稳'],
      toleranceOptions: ['无明显腹胀', '排便节律平稳', '无明显焦虑不适'],
      warningExamples: [
        '规范护理示意：按步骤少量开始，边观察边记录',
        '错误做法提醒：自行加量、跳过适用确认、出现不适仍继续'
      ],
      reminder: '如训练后出现明显腹胀、腹痛或持续不适，请及时联系医院。'
    },
    carePracticeDetail: {
      title: '底盘贴贴与皮肤护理',
      intro: '围绕清洁、皮肤保护和底盘贴合三个动作，用双人协作实景降低理解门槛。',
      image: '/static/3.jpg',
      imageNote: '双人协作场景更适合展示贴贴、固定与观察的连贯动作。',
      steps: [
        {
          title: '清洁造口周围皮肤',
          desc: '先轻柔清洁造口周围皮肤，保持区域干燥，避免用力摩擦。'
        },
        {
          title: '涂抹皮肤保护粉 / 防漏膏',
          desc: '在需要保护的位置薄薄处理，重点帮助底盘后续贴合更稳。'
        },
        {
          title: '裁剪底盘并贴合固定',
          desc: '比对开口大小后完成贴合，最后轻压周围边缘，观察是否服帖。'
        }
      ],
      extraTips: [
        '贴前先看皮肤状态，红、渗、痛时优先参考照护指引',
        '家属可协助递送物品、观察贴合边缘和记录更换时间',
        '对照图片先理解动作顺序，比单看文字更容易掌握'
      ]
    }
  },
  risk: {
    stages: [
      {
        key: 'week1',
        label: '术后 1 周',
        title: '术后 1 周饮食重点',
        desc: '以清淡、软烂、少量多餐为主，先建立基础耐受，减少腹泻和腹胀。',
        overview: [
          { title: '当前饮食原则', desc: '清淡软食、分次进食，每次不过量。' },
          { title: '观察重点', desc: '水样便、腹胀、恶心及造口周围皮肤刺激。' }
        ],
        recommends: ['米汤', '米粥', '蒸蛋羹', '软面条', '去油肉汤', '温水分次饮用'],
        recommendImages: [
          '/static/yinshi/32_0.jpg',
          '/static/yinshi/32_1.jpg',
          '/static/yinshi/32_2.jpg',
          '/static/yinshi/32_3.jpg',
          '/static/yinshi/32_4.jpg',
          '/static/yinshi/32_5.jpg'
        ],
        avoids: ['辛辣刺激', '油炸食物', '生冷食品', '高糖饮料', '粗纤维蔬菜', '糯米制品'],
        principles: [
          '少量多餐，先从容易消化的食物开始',
          '每次新增食物只尝试少量，观察腹胀和腹泻变化',
          '如进食后明显不适，先暂停可疑食物并查看就医边界'
        ]
      },
      {
        key: 'week2',
        label: '术后 2 周',
        title: '术后 2 周饮食重点',
        desc: '在已有耐受基础上逐步增加食物种类，继续避免易腹泻和易梗阻食物。',
        overview: [
          { title: '当前饮食原则', desc: '低渣、易消化、规律三餐，避免一次吃太快太多。' },
          { title: '观察重点', desc: '腹泻频次、胀气、排出变化及底盘贴合情况。' }
        ],
        recommends: ['软米饭', '蒸鱼', '嫩豆腐', '土豆泥', '熟南瓜', '苹果泥'],
        avoids: ['韭菜芹菜梗', '坚果整粒', '烧烤腌制', '奶茶咖啡', '酒精饮品', '辣椒火锅'],
        principles: [
          '继续充分咀嚼，避免边说话边进食导致吞入过多空气',
          '如便次增多，可临时回到更清淡饮食并加强记录',
          '家属协助记录可疑诱因，便于护理团队复盘'
        ]
      },
      {
        key: 'month1',
        label: '术后 1 月',
        title: '术后 1 月饮食重点',
        desc: '进入功能巩固阶段，可适度扩展饮食，但仍要兼顾防腹泻和防梗阻。',
        overview: [
          { title: '当前饮食原则', desc: '循序扩展食谱，保持规律进食和足量饮水。' },
          { title: '观察重点', desc: '控便感、排便节律、胀气与皮肤反复刺激。' }
        ],
        recommends: ['软烂米饭', '鸡胸肉', '炖冬瓜', '山药泥', '香蕉', '酸奶少量尝试'],
        avoids: ['大量豆类', '爆米花', '菌菇整块', '麻辣零食', '过甜糕点', '大量冷饮'],
        principles: [
          '新食物逐项尝试，不同时加入多种高风险食物',
          '训练记录与饮食记录同步看，更容易发现诱因',
          '一旦出现持续不适，不在家自行判断严重程度'
        ]
      },
      {
        key: 'preop',
        label: '回纳前',
        title: '回纳前饮食重点',
        desc: '围绕术前准备维持稳定饮食，减少腹泻、梗阻和不必要的胃肠刺激。',
        overview: [
          { title: '当前饮食原则', desc: '低渣、软烂、少量多餐，保持节律稳定。' },
          { title: '观察重点', desc: '排便节律、腹痛腹胀、造口颜色及排出是否受阻。' }
        ],
        recommends: ['米粥', '蒸蛋', '软烂面条', '鱼肉泥', '少量熟南瓜', '温水分次饮用'],
        avoids: ['糯米制品', '粗纤维菜梗', '辛辣刺激', '油炸食物', '碳酸饮料', '未充分咀嚼坚果'],
        principles: [
          '从少量开始，观察耐受后再调整份量',
          '进食时充分咀嚼，避免暴饮暴食',
          '如出现腹胀、腹泻或明显不适，优先联系护理团队并评估是否就医'
        ]
      }
    ],
    boundaries: [
      '能在家处理：轻度不适、轻微底盘问题、短时饮食不耐受且可缓解',
      '必须去医院：颜色异常、持续疼痛、排出受阻、破溃渗液、全身不适'
    ],
    workflowCards: [
      {
        title: '步骤 1 · 清洁',
        desc: '先温和清洁造口周围皮肤，去除残留并观察皮肤状态。',
        image: '/static/1.jpg',
        mode: 'aspectFit'
      },
      {
        title: '步骤 2 · 更换底盘',
        desc: '参考单人护理实景，核对开口、贴合边缘和皮肤保护用品。',
        image: '/static/2.jpg',
        mode: 'aspectFit'
      },
      {
        title: '步骤 3 · 固定观察',
        desc: '贴合完成后观察边缘是否服帖，再确认是否存在渗漏风险。',
        image: '/static/3.jpg',
        mode: 'aspectFit'
      }
    ],
    skinCareReference: {
      title: '绿色预警 · 造口周围皮肤护理',
      desc: '轻度发红、轻度刺激时，可先对照规范护理示意，理解正确的清洁与保护顺序。',
      image: '/static/2.jpg',
      mode: 'aspectFit'
    },
    videoEntry: {
      title: '视频科普二维码专区',
      desc: '进入后可按患者本人、家属科普、基础疾病知识和出院康复四类查看二维码。',
      path: '/pages/video/index'
    },
    scenarioTabs: ['饮食建议', '常见问题', '什么时候去医院'],
    complications: [
      {
        title: '造口水肿',
        intro: '轻度肿胀需持续观察，避免底盘压迫与局部摩擦。',
        home: '复核底盘开口是否合适，保持清洁与干燥，记录颜色和肿胀变化。',
        observe: '观察是否影响排出、是否持续加重、是否伴随疼痛与颜色异常。',
        hospital: '如水肿迅速加重、颜色发暗、排出受阻或出现明显疼痛，请及时就医。'
      },
      {
        title: '底盘渗漏',
        intro: '常见于贴合不良、皮肤潮湿或开口尺寸不匹配。',
        home: '按规范更换底盘，清洁后待皮肤干燥再粘贴，避免反复撕扯。',
        observe: '记录渗漏频次、位置与是否影响周围皮肤状态。',
        hospital: '如频繁渗漏伴皮肤破损、疼痛加重或无法维持贴合，请前往医院处理。'
      },
      {
        title: '皮肤发红',
        intro: '多与刺激、摩擦或渗漏相关，应尽早按护理步骤干预。',
        home: '暂停刺激性清洁用品，保持皮肤干燥，按护理建议调整底盘与保护用品。',
        observe: '观察发红范围、是否渗液、是否出现疼痛瘙痒加重。',
        hospital: '如红斑扩大、破溃渗液或疼痛明显，请及时就医。'
      }
    ],
    media: {
      title: '护理图示',
      desc: '',
      image: '/static/med-3d-1.jpg',
      mode: 'aspectFit'
    }
  },
  videoHub: {
    notice: '温馨提示：所有视频由三甲医院造口治疗师审核，仅作护理参考，不替代医疗诊断。',
    disclaimer: '本视频仅作护理指导，不替代医疗诊断，如有不适请及时就医。',
    groups: [
      {
        key: 'disease',
        title: '肛肠外科疾病科普',
        desc: '讲清临时性造口的意义、原发病基础知识和回纳手术流程。',
        videos: [
          {
            title: '肛肠疾病治疗',
            image: '/static/肛肠外科收治疾病相关治疗及护理/11.jpg',
            url: 'http://qr61.cn/o445y7/qMsCSAf'
          },
          {
            title: '疾病护理指导',
            image: '/static/肛肠外科收治疾病相关治疗及护理/12.jpg',
            url: 'http://qr61.cn/o445y7/qPjrXM8'
          },
          {
            title: '手术流程科普',
            image: '/static/肛肠外科收治疾病相关治疗及护理/13.jpg',
            url: 'http://qr61.cn/o445y7/q6qPXZg'
          }
        ]
      },
      {
        key: 'care',
        title: '造口护理科普',
        desc: '围绕底盘更换、造口清洁、灌洗操作和皮肤护理做实操演示及饮食生活指导。',
        videos: [
          {
            title: '造口护理',
            image: '/static/造口护理科普视频及饮食生活指导/16.jpg',
            url: 'http://qr61.cn/o445y7/qH7zcZt'
          },
          {
            title: '底盘更换',
            image: '/static/造口护理科普视频及饮食生活指导/17.jpg',
            url: 'http://qr61.cn/o445y7/qmIcwXJ'
          },
          {
            title: '造口清洁',
            image: '/static/造口护理科普视频及饮食生活指导/18.jpg',
            url: 'http://qr61.cn/o445y7/qxLxsF7'
          },
          {
            title: '灌洗操作',
            image: '/static/造口护理科普视频及饮食生活指导/19.jpg',
            url: 'http://qr61.cn/o445y7/qMsCSAf'
          },
          {
            title: '皮肤护理',
            image: '/static/造口护理科普视频及饮食生活指导/20.jpg',
            url: 'http://qr61.cn/o445y7/qsUvfM0'
          },
          {
            title: '饮食指导',
            image: '/static/造口护理科普视频及饮食生活指导/21.jpg',
            url: 'http://qr61.cn/o445y7/q2QNXY1'
          },
          {
            title: '生活指导',
            image: '/static/造口护理科普视频及饮食生活指导/22.jpg',
            url: 'http://qr61.cn/o445y7/qV8zi0h'
          }
        ]
      },
      {
        key: 'support',
        title: '关爱造口人',
        desc: '心理支持、社群陪伴和生活适应指导。',
        videos: [
          {
            title: '关爱造口人',
            image: '/static/关爱造口人/25.jpg',
            url: 'https://qr61.cn/o445y7/qFSgHa4'
          }
        ]
      }
    ]
  },
  support: {
    countdown: {
      days: 18,
      title: '回纳准备倒计时',
      desc: '把术前检查、饮食准备、情绪调适与住院物品清单安排到位。'
    },
    progressCards: [
      { label: '术前资料准备', value: '75%' },
      { label: '住院物品整理', value: '60%' },
      { label: '心理状态评估', value: '较稳定' }
    ],
    checklist: [
      { title: '核对术前检查单', status: '已完成' },
      { title: '准备住院证件与生活用品', status: '进行中' },
      { title: '复盘饮食与排便记录', status: '已完成' },
      { title: '阅读术后康复规划', status: '待开始' }
    ],
    familyChecklist: [
      { title: '整理住院资料袋', status: '已完成' },
      { title: '陪同确认住院时间', status: '进行中' },
      { title: '记录患者情绪变化', status: '待开始' }
    ],
    supportFlow: [
      '倒计时提醒把术前准备拆成可执行小任务',
      '同伴经验帮助患者降低未知焦虑',
      '志愿答疑聚焦护理流程和情绪支持，不触碰诊断边界'
    ],
    reminders: [
      {
        title: '检查提醒',
        desc: '术前一周复核化验、影像及住院安排，避免遗漏影响回纳排期。',
        action: '查看检查清单',
        options: ['化验已复核', '影像已备齐', '住院时间已确认']
      },
      {
        title: '心理支持',
        desc: '回纳前焦虑常见，可通过同伴经验与护理答疑降低未知感。',
        action: '查看陪伴建议',
        options: ['已阅读同伴经验', '已和家属沟通', '需要志愿答疑陪伴']
      }
    ],
    peerTabs: ['即将回纳', '已回纳'],
    postOpPlan: [
      {
        title: '术后 48 小时',
        desc: '重点关注疼痛、下床活动、进食恢复和基础排便观察。'
      },
      {
        title: '术后 1 周',
        desc: '继续按护理建议记录排便次数、便意和饮食耐受情况。'
      },
      {
        title: '术后 1 月',
        desc: '结合恢复节律逐步回归日常生活，保留随访与记录习惯。'
      }
    ],
    posts: [
      {
        type: '即将回纳',
        author: '回纳前 12 天 · 小禾',
        content: '这周开始按清单准备住院物品，心里踏实很多，护士说持续记录排便情况很有帮助。'
      },
      {
        type: '已回纳',
        author: '已回纳 2 周 · 阿宁',
        content: '回纳前最有用的是把检查、饮食和术后安排提前整理好，真的能减少慌乱。'
      },
      {
        type: '即将回纳',
        author: '回纳前 5 天 · K 同学',
        content: '看到别人顺利回纳后恢复，自己也更有信心了，准备按倒计时一步一步来。'
      }
    ],
    media: {
      title: '术前准备视觉板',
      desc: '',
      image: '/static/med-3d-3.jpg',
      mode: 'aspectFill'
    },
    volunteer:
      '医校志愿答疑仅提供护理流程说明、术前准备陪伴和情绪疏导，不涉及医疗诊断。',
    volunteerTopics: ['术前流程怎么安排', '住院物品怎么准备', '焦虑时怎么自我调节']
  },
  profile: {
    name: '刘女士',
    phase: '回纳前准备期',
    hospital: '结直肠外科随访组',
    progress: 82,
    cards: [
      { title: '当前阶段', value: '回纳前准备期' },
      { title: '预计回纳', value: '18 天后' },
      { title: '资料完整度', value: '已同步' }
    ],
    reminders: [
      '明日更新排便记录',
      '术前检查资料待复核',
      '同伴圈回纳经验已更新'
    ],
    familyPanel: [
      '家属可查看每日需协助事项',
      '家属可统一管理术前物品和检查提醒',
      '家属可快速进入风险边界与资料包'
    ],
    resources: [
      {
        title: '回纳资料包',
        desc: '集中查看术前准备、住院物品与护理说明。',
        action: '查看资料'
      },
      {
        title: '随访记录',
        desc: '预留给后续接入真实护理随访信息。',
        action: '查看记录'
      },
      {
        title: '提醒设置',
        desc: '管理训练、饮食、检查与回纳倒计时提示。',
        action: '管理提醒'
      }
    ],
    media: {
      title: '资料包预览',
      desc: '',
      image: '/static/ma.jpg',
      mode: 'aspectFit'
    }
  }
}
