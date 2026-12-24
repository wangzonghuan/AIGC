const DATA = [
    {
        title: "2026.05.10 打车回家猜脑筋急转弯",
        context: "打车回家途中，给宝宝出脑筋急转弯",
        list: [
            { speaker: "adult", name: "爸爸", content: "什么水果最忙？" },
            { speaker: "child", name: "大宝", content: "嗯…（思考中）" },
            { speaker: "child", name: "小宝", content: "芒果…最忙" },
            { speaker: "adult", name: "爸爸", content: "（开始以为小宝说了什么跟芒果很像，没想到他说对了）" },
            { speaker: "adult", name: "妈妈", content: "真棒" }
        ]
    },
    {
        title: "2026.05.05 从外婆家回广州闲聊",
        context: "在外婆家住几天，今天回广州",
        list: [
            { speaker: "adult", name: "妈妈", content: "外婆家好玩吗？" },
            { speaker: "child", name: "小宝", content: "好玩" },
            { speaker: "adult", name: "妈妈", content: "还要不要来？" },
            { speaker: "child", name: "小宝", content: "不来了" }
        ]
    },
    {
        title: "2026.05.02 小宝想吃溶豆耍小聪明",
        context: "去蛋糕店买了溶豆，爸爸说今晚每人吃三粒，已经吃完了，小宝还想吃",
        list: [
            { speaker: "child", name: "小宝", content: "妈妈，饿了（手拿一瓶溶豆）" },
            { speaker: "adult", name: "外婆", content: "饿了，外婆给你热饭" },
            { speaker: "child", name: "小宝", content: "（愣了一下）饭饭吃过了" },
            { speaker: "adult", name: "妈妈", content: "那要吃什么才不饿？" },
            { speaker: "child", name: "小宝", content: "这个" }
        ]
    },
    {
        title: "2026.05.02 小宝没穿鞋下不去楼哭闹",
        context: "浩航和大宝要去楼下玩，先下楼了，小宝没有穿鞋走不了，坐在门口哭",
        list: [
            { speaker: "adult", name: "爸爸", content: "他们没有等你？来爸爸给你穿鞋" },
            { speaker: "child", name: "小宝", content: "好的" },
            { speaker: "adult", name: "爸爸", content: "他们没等你，待会爸爸下去揍他们" },
            { speaker: "child", name: "小宝", content: "揍！" }
        ]
    },
    {
        title: "2026.05.02 到大舅家小宝找拖鞋",
        context: "到宝宝大舅家，大宝穿了拖鞋，小宝没有拖鞋",
        list: [
            { speaker: "child", name: "小宝", content: "我拖鞋呢？" }
        ]
    },
    {
        title: "2026.04.25 吃肠粉小宝问陌生小朋友是几娃",
        context: "周六买菜，吃肠粉中，邻桌有个戴帽子的小朋友",
        list: [
            { speaker: "child", name: "小宝", content: "了了是几娃？" },
            { speaker: "adult", name: "爸爸", content: "🤦‍♂️这个弟弟可能还没看过葫芦娃" }
        ]
    },
    {
        title: "2026.04.25 大宝把潮汕话听成英语",
        context: "妈妈带大宝去同事家聚餐，一男同事也是潮汕人，跟大宝说了一句潮汕话",
        list: [
            { speaker: "adult", name: "同事", content: "大宝，你知道这个叔叔说了什么吗？" },
            { speaker: "child", name: "大宝", content: "（若有所思）他在说英语" }
        ]
    },
    {
        title: "2026.04.11 小宝随口吐槽爸爸",
        context: "爸爸忘记说了什么内容",
        list: [
            { speaker: "child", name: "小宝", content: "了了傻逼爸。" },
            { speaker: "adult", name: "爸爸", content: "😓" }
        ]
    },
    {
        title: "2026.04.06 小宝纠结自己几岁",
        context: "爸爸询问小宝年龄",
        list: [
            { speaker: "adult", name: "爸爸", content: "小宝，你几岁了？" },
            { speaker: "child", name: "小宝", content: "我两个岁了" },
            { speaker: "adult", name: "爸爸", content: "你三岁啦" },
            { speaker: "child", name: "小宝", content: "不是哦" },
            { speaker: "adult", name: "爸爸", content: "那你几岁了？" },
            { speaker: "child", name: "小宝", content: "三个岁了" }
        ]
    },
    {
        title: "2026.03.09 小宝口头禅了了乱用",
        context: "妈妈在切朋友送的番石榴",
        list: [
            { speaker: "adult", name: "妈妈", content: "小宝，这块拿给爷爷吃？" },
            { speaker: "child", name: "小宝", content: "了了不要吃，了了在看手机。" },
            { speaker: "adult", name: "妈妈", content: "🤦‍♀️🤦‍♀️🤦‍♀️" }
        ]
    },
    {
        title: "2026.02.26 磁力片倒塌小宝嘲笑大宝",
        context: "大宝用磁力片搭东西，突然倒塌了",
        list: [
            { speaker: "child", name: "小宝", content: "哈哈哈" },
            { speaker: "child", name: "大宝", content: "哼！没什么好笑的！非得笑！我生气了！" }
        ]
    },
    {
        title: "2026.02.22 小宝为吃零食谎称已刷牙",
        context: "睡前妈妈准备帮小宝刷牙，小宝不喜欢刷牙",
        list: [
            { speaker: "adult", name: "妈妈", content: "小宝，你刷牙了吗？" },
            { speaker: "child", name: "小宝", content: "了了刷过了" },
            { speaker: "adult", name: "妈妈", content: "你给他刷的？" },
            { speaker: "adult", name: "爸爸", content: "没有，我就给大宝刷了" },
            { speaker: "split", name: "分隔", content: "（过了一会儿，爸爸在吃油炸饼，小宝想吃）" },
            { speaker: "child", name: "小宝", content: "爸爸，要吃" },
            { speaker: "adult", name: "爸爸", content: "你不是已经刷牙了吗？已经刷牙不能吃了" },
            { speaker: "child", name: "小宝", content: "没有刷牙" },
            { speaker: "adult", name: "爸爸", content: "🤦‍♂️🤦‍♂️🤦‍♂️" }
        ]
    }
];