const DATA = [
    {
        title: "2024.12.07 宝宝看手机没完没了不肯收手",
        context: "宝宝看手机没完没了，不肯收手",
        list: [
            { speaker: "adult", name: "爸爸", content: "爸爸数到3，你再不关我就自己关！" },
            { speaker: "adult", name: "爸爸", content: "1！" },
            { speaker: "child", name: "宝宝", content: "啊！打！打si你个小屁孩！（一巴掌打在爸爸身上）" }
        ]
    },
    {
        title: "2024.12.07 让爸爸不洗澡直接读书",
        list: [
            { speaker: "child", name: "宝宝", content: "爸爸，你给我读一下书好吗？" },
            { speaker: "adult", name: "爸爸", content: "好啊，爸爸洗完澡就给你读。" },
            { speaker: "child", name: "宝宝", content: "爸爸不要洗澡了，直接读吧！" },
            { speaker: "adult", name: "爸爸", content: "爸爸不洗澡怎么可以，这么臭，你不是老说爸爸臭吗？" },
            { speaker: "child", name: "宝宝", content: "爸爸不臭，爸爸和妈妈一样香！" },
            { speaker: "adult", name: "爸爸", content: "骗人！你闻一下（伸出手让宝宝闻）" },
            { speaker: "child", name: "宝宝", content: "可能有一点点香吧（面露笑意）" },
            { speaker: "adult", name: "爸爸", content: "（😭我就说你是骗人了吧）" }
        ]
    },
    {
        title: "2024.11.28 爸爸出门折返吃包子",
        context: "爸爸早上出门了，想了想还是吃点包子再走，于是返回去吃包子",
        list: [
            { speaker: "child", name: "宝宝", content: "我不是和你说了拜拜了吗？（你怎么还在这里？）" },
            { speaker: "adult", name: "爸爸", content: "……😭（惊掉了口中的半边包子）" }
        ]
    },
    {
        title: "2024.11.21 看旧照片聊妈妈大肚子",
        context: "妈妈和宝宝一起看以前出去玩的照片，那是弟弟还没出生",
        list: [
            { speaker: "adult", name: "妈妈", content: "妈妈的肚子为什么那么大？" },
            { speaker: "child", name: "宝宝", content: "因为妈妈吃了很多饭饭。" },
            { speaker: "adult", name: "爸爸", content: "😭" }
        ]
    },
    {
        title: "2024.11.03 高铁上认饮料字",
        context: "周末宝宝妈妈带宝宝出趟远门，今天回来的高铁票，妈妈发来了视频",
        list: [
            { speaker: "adult", name: "妈妈", content: "宝宝，妈妈这里写的是什么？（手上拿着“茶理制造”的饮料）" },
            { speaker: "child", name: "大宝", content: "写了“小孩不能喝，小孩不能喝！”" },
            { speaker: "adult", name: "爸爸", content: "😀😀😀" }
        ]
    },
    {
        title: "2024.10.29 大宝识破奶粉毫升数",
        context: "大宝中午没睡觉，晚饭后不久就睡着了。大概9点又起来了，刷完牙说要喝奶，爸爸心想这么晚了估计喝不了太多了，就比平时少泡了50，泡了150",
        list: [
            { speaker: "child", name: "大宝", content: "（一拿到奶瓶就哭了）😫哇，爸爸你泡150我喝不饱！" },
            { speaker: "adult", name: "爸爸", content: "（这小屁孩也太精了吧！）😅是泡了200啊，刚才你自己喝了一口了。（太惊险了😀）" }
        ]
    },
    {
        title: "2024.10.12 大宝做噩梦",
        context: "宝宝做噩梦中…",
        list: [
            { speaker: "child", name: "大宝", content: "妈妈！弟弟又抢我的玩具了！！" }
        ]
    },
    {
        title: "2024.10.12 宝宝借口小不叠衣服",
        list: [
            { speaker: "adult", name: "爸爸", content: "还有些衣服没有叠，你要不要帮忙叠？" },
            { speaker: "child", name: "大宝", content: "（我不…）嗯，我现在还太小，还不会叠。" },
            { speaker: "adult", name: "爸爸", content: "😭" }
        ]
    },
    {
        title: "2024.09.29 大宝聊恐龙",
        list: [
            { speaker: "adult", name: "姑姑", content: "这是什么？" },
            { speaker: "child", name: "大宝", content: "这是犀牛，犀牛很像三角龙。" },
            { speaker: "adult", name: "姑姑", content: "哇塞！你还知道三角龙啊？！" },
            { speaker: "adult", name: "妈妈", content: "她最喜欢恐龙了，三角龙、霸王龙都知道。" },
            { speaker: "adult", name: "姑姑", content: "你喜欢霸王龙吗？" },
            { speaker: "child", name: "大宝", content: "我不喜欢霸王龙，霸王龙会咬我。" }
        ]
    },
    {
        title: "2024.09.28 凌晨大宝哭着要爸爸",
        context: "爸爸把宝宝哄睡后就让放到她奶奶那里睡，凌晨5点奶奶起来上洗手间，宝宝也起来了…",
        list: [
            { speaker: "child", name: "大宝", content: "奶奶！" },
            { speaker: "adult", name: "奶奶", content: "哎。" },
            { speaker: "child", name: "大宝", content: "（哭起）我要爸爸！" }
        ]
    },
    {
        title: "2024.09.24 小宝误会姐姐喝奶",
        list: [
            { speaker: "child", name: "小宝", content: "啊～啊～啊～！（😫以为姐姐喝了他的奶）" }
        ]
    },
    {
        title: "2024.09.22 宝宝看恐龙全都要",
        list: [
            { speaker: "child", name: "大宝", content: "爸爸，我要刷牙看恐龙。" },
            { speaker: "adult", name: "爸爸", content: "好啊，你要看三角龙还是霸王龙？" },
            { speaker: "child", name: "大宝", content: "三角龙和霸王龙全部都要！" },
            { speaker: "adult", name: "爸爸", content: "😫（大人才做选择，宝宝全部都要！）" }
        ]
    },
    {
        title: "2024.09.17 大宝挖沙不肯回家",
        list: [
            { speaker: "adult", name: "妈妈", content: "大宝，我们要走了。" },
            { speaker: "split", name: "分隔", content: "（假装没听到，继续挖沙）" },
            { speaker: "adult", name: "妈妈", content: "大宝，我们要走了，回去了。" },
            { speaker: "split", name: "分隔", content: "（还是假装没听到，还是继续挖沙）" },
            { speaker: "adult", name: "妈妈", content: "王清蕙，王清蕙是谁？" },
            { speaker: "child", name: "大宝", content: "我是王清蕙，不回家。" }
        ]
    },
    {
        title: "2024.09.16 宝宝自创刷牙歌",
        list: [
            { speaker: "child", name: "大宝", content: "刷牙啊刷牙啊，我要刷牙。一是闭上牙齿，啊是张大嘴。一一一一，啊啊啊啊，一一一一啊。" }
        ]
    }
];