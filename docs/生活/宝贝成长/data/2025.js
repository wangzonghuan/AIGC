const DATA = [
    {
        title: "2025.10.02 大宝教小宝说错问候语",
        context: "早上爸爸送大宝去幼儿园，都会跟她说：大宝，待会看到老师，就要说老师早上好。国庆节2号下午，姑姑来了",
        list: [
            { speaker: "child", name: "大宝", content: "小宝，我跟你说啊，待会姑姑来了，就要跟姑姑说：姑姑，早上好！" },
            { speaker: "adult", name: "爸爸", content: "现在都下午了，不用说早上好，说姑姑好就行了" },
            { speaker: "adult", name: "妈妈", content: "🤦‍♀️" }
        ]
    },
    {
        title: "2025.08.29 大宝吐槽爸爸发型丑",
        context: "爸爸下班回家了",
        list: [
            { speaker: "child", name: "小宝", content: "爸爸！" },
            { speaker: "adult", name: "爸爸", content: "爸爸回来了！" },
            { speaker: "child", name: "大宝", content: "爸爸，你这发型是在哪里剪的？好丑啊～！" },
            { speaker: "adult", name: "爸爸", content: "😭😭😭" }
        ]
    },
    {
        title: "2025.06.04 大宝评价饺子味道",
        context: "爸爸煮饺子询问好不好吃",
        list: [
            { speaker: "adult", name: "爸爸", content: "爸爸煮的饺子好不好吃？" },
            { speaker: "child", name: "大宝", content: "好吃！" },
            { speaker: "adult", name: "爸爸", content: "是爸爸煮的好吃，还是妈妈包的好吃？" },
            { speaker: "child", name: "大宝", content: "妈妈包的好吃！" },
            { speaker: "adult", name: "爸爸", content: "…" },
            { speaker: "child", name: "大宝", content: "爸爸煮的也好吃" }
        ]
    },
    {
        title: "2025.06.04 大宝闹别扭不敢吃爸爸做的饭",
        context: "爸爸做好晚餐了",
        list: [
            { speaker: "adult", name: "爸爸", content: "大宝，吃饭了" },
            { speaker: "child", name: "大宝", content: "爸爸煮的饭饭不敢吃（下午被爸爸揍了）" }
        ]
    },
    {
        title: "2025.06.01 大宝夸妈妈还找理由晚睡",
        context: "日常睡前闲聊",
        list: [
            { speaker: "child", name: "大宝", content: "爸爸快看妈妈刷牙了" },
            { speaker: "adult", name: "爸爸", content: "嗯，待会爸爸也要刷牙了" },
            { speaker: "child", name: "大宝", content: "妈妈，你真棒！" },
            { speaker: "adult", name: "爸爸", content: "大宝待会要赶紧去睡觉了，黑眼圈都出来了" },
            { speaker: "child", name: "大宝", content: "公主本来就有黑眼圈。爱莎有黑眼圈" }
        ]
    },
    {
        title: "2025.05.30 大宝闹脾气不想吃饭",
        context: "爸爸催大宝收玩具吃饭",
        list: [
            { speaker: "adult", name: "爸爸", content: "大宝，把玩具收了，我们要吃饭了" },
            { speaker: "child", name: "大宝", content: "饭不想吃，看着都心烦" }
        ]
    },
    {
        title: "2025.05.23 大宝贴心给小宝留火龙果",
        context: "小宝在午休，大宝没睡着，吃火龙果，给小宝留了半个",
        list: [
            { speaker: "adult", name: "爸爸", content: "大宝，怎么不吃完啊？" },
            { speaker: "child", name: "大宝", content: "留一点给弟弟吃" },
            { speaker: "adult", name: "爸爸", content: "给弟弟留了半个，这些你吃了吧" },
            { speaker: "child", name: "大宝", content: "要给弟弟留一点嘛" },
            { speaker: "adult", name: "爸爸", content: "已经给弟弟留了半个了，在冰箱这些你吃了吧" },
            { speaker: "split", name: "分隔", content: "（大宝才把剩下的吃掉了）" }
        ]
    },
    {
        title: "2025.05.19 大宝担心妈妈没带伞",
        context: "天空突然乌云密布、狂风大作",
        list: [
            { speaker: "adult", name: "爸爸", content: "哎呀，要下雨了！" },
            { speaker: "child", name: "大宝", content: "哎呀，我的老妈子没有带伞！" }
        ]
    },
    {
        title: "2025.04.27 大宝懂事等妈妈起床再吃披萨",
        context: "大宝午睡醒了，桌上留着半块披萨",
        list: [
            { speaker: "adult", name: "爸爸", content: "你要不要吃披萨？" },
            { speaker: "child", name: "大宝", content: "（背过身不理人）" },
            { speaker: "adult", name: "爸爸", content: "吃吧～" },
            { speaker: "child", name: "大宝", content: "等妈妈起来才能吃～" },
            { speaker: "adult", name: "爸爸", content: "刚才你睡着时，妈妈已经吃过一半了" },
            { speaker: "child", name: "大宝", content: "（照样背过身不理人）" }
        ]
    },
    {
        title: "2025.04.11 小宝第一次标准大声叫爸爸",
        context: "小宝成长小瞬间",
        list: [
            { speaker: "adult", name: "爸爸", content: "今天小宝算是第一次标准地、大声地叫爸爸了👍" }
        ]
    },
    {
        title: "2025.04.06 大宝懂事不舍得吃完甜甜圈",
        context: "大宝喊饿想吃东西",
        list: [
            { speaker: "child", name: "大宝", content: "妈妈，我饿了" },
            { speaker: "adult", name: "妈妈", content: "那去拿点东西吃吧" },
            { speaker: "adult", name: "爸爸", content: "爸爸帮你拿" },
            { speaker: "adult", name: "爸爸", content: "你吃个甜甜圈吧？（还剩一个）" },
            { speaker: "child", name: "大宝", content: "这个甜甜圈是弟弟的（她昨天吃了一个了）" },
            { speaker: "adult", name: "爸爸", content: "（还挺会为弟弟着想嘛）弟弟在喝奶，你吃吧" },
            { speaker: "child", name: "大宝", content: "不可以（眼神很想吃）" },
            { speaker: "adult", name: "爸爸", content: "你吃一半，给弟弟留一半" },
            { speaker: "child", name: "大宝", content: "那好吧，我就吃一口" },
            { speaker: "split", name: "分隔", content: "——— 爸去房间了，过了一会儿———" },
            { speaker: "adult", name: "爸爸", content: "（刚从房间出来）" },
            { speaker: "child", name: "大宝", content: "（正在装剩下的一口甜甜圈）嗯，这个就留个弟弟吃吧～" },
            { speaker: "adult", name: "爸爸", content: "～(￣▽￣～)~（就剩一口了，好歹留了）" }
        ]
    },
    {
        title: "2025.03.29 大宝不怕爸爸生气",
        context: "爸爸假装生气问话",
        list: [
            { speaker: "adult", name: "爸爸", content: "爸爸生气你们怕不怕？！" },
            { speaker: "child", name: "大宝", content: "不怕！我们会打你！" },
            { speaker: "adult", name: "爸爸", content: "😭😭😭" }
        ]
    },
    {
        title: "2025.03.25 大宝拿魔法棒要把爸爸变青蛙",
        context: "大宝手拿魔法棒玩耍",
        list: [
            { speaker: "child", name: "大宝", content: "劳资蜀道山，就要给你变身" },
            { speaker: "adult", name: "爸爸", content: "你要把我变成什么？" },
            { speaker: "child", name: "大宝", content: "把你变成臭青蛙！" },
            { speaker: "adult", name: "爸爸", content: "😭😭😭" }
        ]
    },
    {
        title: "2025.03.20 大宝脑洞解读奶茶包装字",
        context: "爸爸拿了一瓶统一阿萨姆奶茶摇了摇正准备喝，大宝盯着想要喝",
        list: [
            { speaker: "adult", name: "爸爸", content: "这里写着什么？" },
            { speaker: "child", name: "大宝", content: "写着爸爸的名字" },
            { speaker: "adult", name: "爸爸", content: "爸爸的名字宗欢，才两个字啊，这里这么多字呢～" },
            { speaker: "child", name: "大宝", content: "（想了想）写着“爸爸叫宗欢”" },
            { speaker: "adult", name: "爸爸", content: "😀😀😀" },
            { speaker: "adult", name: "妈妈", content: "😀😀😀" },
            { speaker: "adult", name: "爸爸", content: "写着“小孩不能喝”！" }
        ]
    },
    {
        title: "2025.03.19 大宝喊小宝一起捣乱",
        context: "大宝和小宝在房间乱翻东西，小宝突然跑出去找妈妈了",
        list: [
            { speaker: "child", name: "大宝", content: "小宝，快进来一起捣乱～！" },
            { speaker: "adult", name: "妈妈", content: "🤦‍♀️🤦‍♀️🤦‍♀️" },
            { speaker: "adult", name: "爸爸", content: "😨😨😨" }
        ]
    },
    {
        title: "2025.03.16 大宝管教爸爸玩手机",
        context: "家务忙完了，爸爸在房间看看手机",
        list: [
            { speaker: "child", name: "大宝", content: "爸爸，还在工作啊～立马给我停！听到没？！" },
            { speaker: "adult", name: "爸爸", content: "……" },
            { speaker: "child", name: "大宝", content: "爸爸，下次不能这样了，知道没？！" },
            { speaker: "adult", name: "爸爸", content: "爸爸错了，爸爸错了，爸爸去洗澡了" },
            { speaker: "adult", name: "爸爸", content: "😭😭😭" }
        ]
    },
    {
        title: "2025.03.16 大宝只愿意给爸妈分享一小口蛋糕",
        context: "大宝在亚运广场超市买了个草莓蛋糕",
        list: [
            { speaker: "child", name: "大宝", content: "这是我的草莓蛋糕（看着爸爸）" },
            { speaker: "adult", name: "爸爸", content: "能不能给爸爸分享一口？" },
            { speaker: "child", name: "大宝", content: "可以" },
            { speaker: "adult", name: "爸爸", content: "能不能跟弟弟分享一下？" },
            { speaker: "child", name: "大宝", content: "只能分享一小口哦（拇指和食指比出一点点）" }
        ]
    },
    {
        title: "2025.03.08 地铁上大宝不让爸爸看自己",
        context: "地铁上，爸爸看着大宝吃东西",
        list: [
            { speaker: "child", name: "大宝", content: "看什么看？！" },
            { speaker: "adult", name: "妈妈", content: "妈妈能不能看你？" },
            { speaker: "child", name: "大宝", content: "可以啊" },
            { speaker: "adult", name: "爸爸", content: "那爸爸能不能看你？" },
            { speaker: "child", name: "大宝", content: "不行！" },
            { speaker: "adult", name: "爸爸", content: "为什么？" },
            { speaker: "child", name: "大宝", content: "因为啊，你太丑了。" },
            { speaker: "adult", name: "爸爸", content: "🤦‍♂️🤦‍♂️🤦‍♂️" },
            { speaker: "adult", name: "妈妈", content: "😀😀😀" }
        ]
    },
    {
        title: "2025.02.28 大宝奇葩过生日规矩",
        context: "大宝聊过生日话题",
        list: [
            { speaker: "child", name: "大宝", content: "爸爸，我要过生日。" },
            { speaker: "adult", name: "爸爸", content: "对啊，我们现在就是在过生日啊，今天是妈妈的生日。" },
            { speaker: "child", name: "大宝", content: "爸爸，妈妈和我过生日，你跟佑仔过生日也行。" },
            { speaker: "adult", name: "爸爸", content: "爸爸不能和陪你过生日吗？" },
            { speaker: "child", name: "大宝", content: "不行，你是男孩子，男孩子不能陪女孩子过生日。" },
            { speaker: "adult", name: "爸爸", content: "🤦‍♂️🤦‍♂️🤦‍♂️" }
        ]
    },
    {
        title: "2025.02.27 大宝严肃催爸爸戴围巾",
        context: "爸爸咳嗽没有带围巾，围巾放在床上",
        list: [
            { speaker: "child", name: "大宝", content: "爸爸，你的围巾怎么在床上？" },
            { speaker: "adult", name: "爸爸", content: "啊？" },
            { speaker: "child", name: "大宝", content: "立马给我戴好！听到没？我数到三！" },
            { speaker: "adult", name: "爸爸", content: "😵‍💫😵‍💫😵‍💫" }
        ]
    },
    {
        title: "2025.02.15 小宝喊人只认妈妈",
        context: "两个宝宝坐在地上吃海苔",
        list: [
            { speaker: "adult", name: "爸爸", content: "叫爸爸！" },
            { speaker: "child", name: "大宝", content: "爸爸！" },
            { speaker: "adult", name: "爸爸", content: "你呢？" },
            { speaker: "child", name: "小宝", content: "妈妈～" },
            { speaker: "adult", name: "爸爸", content: "😭😭😭😵‍💫" }
        ]
    },
    {
        title: "2025.02.04 大宝曲解南塔公园名字",
        context: "爸爸提议下午去公园",
        list: [
            { speaker: "adult", name: "爸爸", content: "我们下午可以去南塔公园" },
            { speaker: "child", name: "宝宝", content: "我们又不想去南塔公园" },
            { speaker: "adult", name: "爸爸", content: "为什么不想去？" },
            { speaker: "child", name: "宝宝", content: "南塔公园太“南”了" },
            { speaker: "adult", name: "爸爸", content: "😅😅😅" },
            { speaker: "adult", name: "妈妈", content: "😭😭😭" },
            { speaker: "adult", name: "爸爸", content: "那去北塔公园吧" },
            { speaker: "child", name: "宝宝", content: "北塔公园可以" }
        ]
    },
    {
        title: "2025.01.16 宝宝分不清熊和猪",
        context: "医生拿玩具询问宝宝",
        list: [
            { speaker: "adult", name: "医生", content: "宝宝乖乖，阿姨给你个玩具玩玩～" },
            { speaker: "adult", name: "医生", content: "这个是熊还是猪啊？" },
            { speaker: "child", name: "宝宝", content: "熊猪猪～" },
            { speaker: "adult", name: "爸爸", content: "🤦‍♂️🤦‍♂️🤦‍♂️" },
            { speaker: "adult", name: "妈妈", content: "🤦‍♀️🤦‍♀️🤦‍♀️" }
        ]
    },
    {
        title: "2025.01.15 大宝给爸爸限定家务只能洗PP",
        context: "宝宝聊刷牙话题",
        list: [
            { speaker: "child", name: "宝宝", content: "爸爸，我让妈妈给我刷牙。" },
            { speaker: "adult", name: "爸爸", content: "爸爸以后还有资格给你刷牙吗？" },
            { speaker: "child", name: "宝宝", content: "爸爸你没资格了。" },
            { speaker: "adult", name: "爸爸", content: "那爸爸以后能给你干什么？" },
            { speaker: "child", name: "宝宝", content: "爸爸，你以后只能给我洗PP。" },
            { speaker: "adult", name: "爸爸", content: "😭😭😭" }
        ]
    },
    {
        title: "2025.01.05 大宝被揍了也不怕爸爸",
        context: "大宝先是用东西打小宝，爸爸揍了她；爸爸转头去洗碗，过一会儿小宝在笑，马上又哭了起来，爸爸冲出厨房一看，大宝用快递袋子把小宝的头套起来了，爸爸又揍了大宝，爸爸反思不能总打孩子",
        list: [
            { speaker: "adult", name: "爸爸", content: "爸爸凶不凶？你怕不怕爸爸？" },
            { speaker: "child", name: "大宝", content: "不怕。" },
            { speaker: "adult", name: "爸爸", content: "爸爸刚才打你屁屁了，你不怕吗？" },
            { speaker: "child", name: "大宝", content: "不怕！" },
            { speaker: "adult", name: "爸爸", content: "为什么啊？" },
            { speaker: "child", name: "大宝", content: "因为啊～，我打打打～打你个直男孩！（双手做出打拳的动作）" },
            { speaker: "adult", name: "爸爸", content: "😭（一点威严都没有了）" }
        ]
    },
    {
        title: "2025.01.04 睡前讲故事爸爸自己先睡着了",
        context: "睡前给大宝讲故事",
        list: [
            { speaker: "adult", name: "爸爸", content: "从前，在一个森林里面，有三只小猪，你知道他们分别叫什么名字吗？" },
            { speaker: "child", name: "大宝", content: "我不知道啊～" },
            { speaker: "adult", name: "爸爸", content: "分别是大猪、二猪和三猪。他们…💤💤💤" },
            { speaker: "adult", name: "爸爸", content: "💤💤💤（睡着了）" },
            { speaker: "child", name: "大宝", content: "你怎么不讲了呢？" },
            { speaker: "adult", name: "爸爸", content: "（惊醒过来）哎呀，爸爸太困了，用手机给你听好吗？" },
            { speaker: "child", name: "大宝", content: "不行！快讲！" },
            { speaker: "adult", name: "爸爸", content: "😭😭😭" }
        ]
    }
];