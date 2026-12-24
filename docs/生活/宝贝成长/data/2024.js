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
    },
    {
        title: "2024.08.18 宝宝不敢独自喝水套路加冷水",
        list: [
            { speaker: "child", name: "宝宝", content: "爸爸我要喝水。" },
            { speaker: "adult", name: "爸爸", content: "水在桌子上你自己去拿吧。" },
            { speaker: "child", name: "宝宝", content: "爸爸和我一起去拿吧！我不敢去。" },
            { speaker: "adult", name: "爸爸", content: "好，爸爸陪你去。" },
            { speaker: "child", name: "宝宝", content: "（就喝了一口）喝完了！" },
            { speaker: "adult", name: "爸爸", content: "这么快？！" },
            { speaker: "child", name: "宝宝", content: "我不喜欢喝热水，要加点冷水。（温水，不热）" },
            { speaker: "adult", name: "爸爸", content: "这水不热啊，爸爸试过的。" },
            { speaker: "child", name: "宝宝", content: "要加点冷水。" },
            { speaker: "adult", name: "爸爸", content: "好好，给你加点冷水。（拿起水杯随便弄了一下）嗯，加好冷水了。（根本没做任何操作）" },
            { speaker: "child", name: "宝宝", content: "（拿起水杯咕咕咕的喝了起来）" },
            { speaker: "adult", name: "爸爸", content: "水冷了吧？" },
            { speaker: "child", name: "宝宝", content: "冷了。" },
            { speaker: "adult", name: "爸爸", content: "（自从带娃后，感觉每天都在“骗”人😅，罪过罪过，阿弥陀佛）" }
        ]
    },
    {
        title: "2024.08.17 宝宝自己用尿不湿尿尿",
        context: "起因：有次正准备给宝宝刷牙，宝宝突然说要尿尿，我心想有点麻烦了就说：你穿了尿不湿就直接尿吧，没关系的",
        list: [
            { speaker: "adult", name: "爸爸", content: "宝宝刷牙前先上一下厕所吧？（刚起床）" },
            { speaker: "child", name: "宝宝", content: "有尿不湿，没关系。（站在马桶边把尿尿到了尿不湿里面）" },
            { speaker: "adult", name: "爸爸", content: "😭😅（尿不湿很贵的！）" }
        ]
    },
    {
        title: "2024.08.17 宝宝嫌弃衣服砸掉",
        context: "晚上睡前换睡衣",
        list: [
            { speaker: "adult", name: "爸爸", content: "来，抬起手爸爸给你换个衣服。（晚上睡前换睡衣）" },
            { speaker: "child", name: "宝宝", content: "这个臭衣服不要了！（边说边把脱下的衣服用力一砸！）" },
            { speaker: "adult", name: "爸爸", content: "（啧啧啧，好有钱的感觉😅）" }
        ]
    },
    {
        title: "2024.08.17 和奶奶视频撒娇哭穷",
        context: "宝宝和奶奶视频通话中…",
        list: [
            { speaker: "child", name: "宝宝", content: "奶奶，奶奶" },
            { speaker: "adult", name: "奶奶", content: "哎！😁" },
            { speaker: "child", name: "宝宝", content: "奶奶，我没有水果吃。（刚吃了桃子和石榴🤦‍♀️）" },
            { speaker: "adult", name: "奶奶", content: "你妈妈没有给你买水果吃吗？" },
            { speaker: "adult", name: "爸爸", content: "乱说，刚吃了桃子和石榴。" },
            { speaker: "child", name: "宝宝", content: "妈妈和爸爸都没有钱。" },
            { speaker: "adult", name: "爸爸", content: "（无语😅）" },
            { speaker: "adult", name: "妈妈", content: "（无语🤦‍♀️）" },
            { speaker: "adult", name: "奶奶", content: "奶奶发工资了，给你打钱买水果！" }
        ]
    },
    {
        title: "2024.08.16 宝宝霸占柠檬茶不给喝",
        context: "宝宝霸占妈妈刚买的冰柠檬茶",
        list: [
            { speaker: "adult", name: "爸爸", content: "给爸爸喝一口！（伸手去夺）" },
            { speaker: "child", name: "宝宝", content: "No! No! ~~ No! No! No!" },
            { speaker: "adult", name: "爸爸", content: "这是冰的！怎么可以喝那么多？！给爸爸喝一口！" },
            { speaker: "child", name: "宝宝", content: "不是你的，是我的！" },
            { speaker: "adult", name: "爸爸", content: "是你的就不能给爸爸喝一口吗？小气鬼！😭" }
        ]
    },
    {
        title: "2024.08.16 宝宝哄生气妈妈",
        context: "妈妈正在生气，满脸不开心☹️，大家都没有午饭吃😭",
        list: [
            { speaker: "child", name: "宝宝", content: "你胎（开）心一点。（看着妈妈，满脸认真地说）" },
            { speaker: "adult", name: "妈妈", content: "（绷不住地笑了😀，之后就去做饭了）" },
            { speaker: "adult", name: "爸爸", content: "（耶✌，有饭吃了！）" }
        ]
    },
    {
        title: "2024.08.15 蚊子咬腿喊痛",
        list: [
            { speaker: "child", name: "宝宝", content: "妈妈，我这里痛。（腿被蚊子咬了）" },
            { speaker: "adult", name: "妈妈", content: "哪里？妈妈看看。" },
            { speaker: "adult", name: "妈妈", content: "这里吗？好点没有？（用手揉了揉）" },
            { speaker: "child", name: "宝宝", content: "没一点。" }
        ]
    },
    {
        title: "2024.08.14 宝宝脑洞吹西瓜",
        list: [
            { speaker: "child", name: "宝宝", content: "爸爸这个是什么？（明知故问，想吃西瓜）" },
            { speaker: "adult", name: "爸爸", content: "西瓜，刚从冰箱拿出来，还不能吃。" },
            { speaker: "child", name: "宝宝", content: "爸爸用那个吹一下（指着角落的正运行的风扇），吹一下就能吃了。" },
            { speaker: "adult", name: "爸爸", content: "这不是一直在吹嘛，待会就能吃了。" },
            { speaker: "child", name: "宝宝", content: "西瓜的衣服是绿色的，宝宝的衣服是彩虹色的。" },
            { speaker: "adult", name: "爸爸", content: "😆😆😀" }
        ]
    },
    {
        title: "2024.08.10 小宝吃米糊咬脚趾",
        context: "修路把水管弄破了，听说名苑这一片区域都停水了。来南沙cocopark大师兄吃晚餐，妈妈和大宝去洗手了，由爸爸来接手喂小宝吃米糊",
        list: [
            { speaker: "child", name: "小宝", content: "（嘴上沾满米糊，掰起脚趾头往嘴里咬！）" },
            { speaker: "adult", name: "爸爸", content: "啊！？😫" }
        ]
    },
    {
        title: "2024.08.09 宝宝也要过七夕浪漫",
        list: [
            { speaker: "adult", name: "爸爸", content: "明天七夕节带你出去浪漫一下！（对宝宝妈妈说）" },
            { speaker: "child", name: "宝宝", content: "我也要出去浪漫一下！" },
            { speaker: "adult", name: "爸爸", content: "（流汗😅）" }
        ]
    },
    {
        title: "2024.08.04 宝宝玩疯乱说话",
        context: "宝宝和哥哥姐姐玩得疯，爸爸的话都不听了",
        list: [
            { speaker: "child", name: "宝宝", content: "爸爸" },
            { speaker: "adult", name: "爸爸", content: "你还知道我是你爸爸？我是不是你爸爸？" },
            { speaker: "child", name: "宝宝", content: "我不是你爸爸。" },
            { speaker: "adult", name: "爸爸", content: "（无语😭）" }
        ]
    },
    {
        title: "2024.08.01 宝宝说只有妈妈有钱",
        context: "带宝宝买完菜回家路上",
        list: [
            { speaker: "child", name: "宝宝", content: "妈妈买了紫色的葡萄" },
            { speaker: "adult", name: "妈妈", content: "对，妈妈买了葡萄，是妈妈给钱买的哦，宝宝有钱吗？" },
            { speaker: "child", name: "宝宝", content: "宝宝没有钱，只有妈妈有钱" },
            { speaker: "adult", name: "妈妈", content: "那爸爸有钱吗？" },
            { speaker: "child", name: "宝宝", content: "爸爸没有钱，爸爸，宝宝，弟弟都没有钱，只有妈妈有钱。" },
            { speaker: "adult", name: "爸爸", content: "（妈妈是广州富婆😺）" }
        ]
    },
    {
        title: "2024.07.31 宝宝解释眼泪",
        list: [
            { speaker: "adult", name: "爸爸", content: "宝宝哭了吗？" },
            { speaker: "child", name: "宝宝", content: "宝宝没有哭。" },
            { speaker: "adult", name: "爸爸", content: "那宝宝的眼睛怎么湿了？" },
            { speaker: "child", name: "宝宝", content: "（不知如何作答，双手摸着眼睛）啊🙀，我哭得眼泪全是眼睛！" }
        ]
    },
    {
        title: "2024.07.26 宝宝喜欢爸爸刷牙",
        list: [
            { speaker: "child", name: "宝宝", content: "爸爸，我不喜欢妈妈（不喜欢妈妈帮她刷牙），我喜欢爸爸帮我刷牙。" },
            { speaker: "adult", name: "爸爸", content: "为什么呀？" },
            { speaker: "child", name: "宝宝", content: "爸爸帮我刷牙可以看宝宝巴士。（伸出食指比出一的手势）就看一会儿，不能看很久，看很久眼睛会痛痛、会被怪兽云抓走哦！" }
        ]
    },
    {
        title: "2024.07.19 宝宝自夸小可爱",
        list: [
            { speaker: "child", name: "宝宝", content: "我是无敌的无敌的无敌的无敌的无敌的无敌的小喝（可）爱！" }
        ]
    },
    {
        title: "2024.07.12 宝宝改歌词",
        list: [
            { speaker: "adult", name: "爸爸", content: "小螺号，滴滴滴吹，海鸥听了展翅飞～🎶" },
            { speaker: "child", name: "宝宝", content: "爸爸，不是小螺号，是小蜗号。" },
            { speaker: "adult", name: "爸爸", content: "是小螺号呀，歌词是这么写的。" },
            { speaker: "child", name: "宝宝", content: "是小蜗号，不是小螺号。小蜗号，滴滴滴吹～🎶" },
            { speaker: "adult", name: "爸爸", content: "（无语😭）" }
        ]
    },
    {
        title: "2024.07.08 宝宝说爸爸盛饭不香",
        list: [
            { speaker: "adult", name: "爸爸", content: "妈妈做的饭饭香不香？" },
            { speaker: "child", name: "宝宝", content: "香！" },
            { speaker: "adult", name: "爸爸", content: "爸爸盛的饭饭香不香？" },
            { speaker: "child", name: "宝宝", content: "不香！" },
            { speaker: "adult", name: "爸爸", content: "（无语😭）" }
        ]
    },
    {
        title: "2024.07.04 宝宝说妈妈香爸爸臭",
        list: [
            { speaker: "adult", name: "爸爸", content: "今晚跟爸爸睡还是妈妈睡？" },
            { speaker: "child", name: "宝宝", content: "跟妈妈睡，爸爸好臭！" },
            { speaker: "adult", name: "爸爸", content: "爸爸怎么臭了，爸爸才不臭呢。" },
            { speaker: "child", name: "宝宝", content: "（皱起鼻子朝爸爸闻了闻）嗯，好臭！" },
            { speaker: "adult", name: "爸爸", content: "你闻闻妈妈臭不臭？" },
            { speaker: "child", name: "宝宝", content: "（装模作样皱起鼻子朝妈妈闻了闻 <妈妈和她隔了张桌子>）嗯，妈妈好香！" },
            { speaker: "child", name: "宝宝", content: "香妈妈，臭爸爸！" },
            { speaker: "adult", name: "爸爸", content: "（无语😓）" }
        ]
    },
    {
        title: "2024.07.04 宝宝发现和爸爸都有肚子",
        list: [
            { speaker: "child", name: "宝宝", content: "（指着爸爸的啤酒肚）你有肚子，我也有肚子；你把肚子放到衣服里面去了，我也把肚子放到衣服里面去了，我们都把肚子放到衣服里面去了。" }
        ]
    },
    {
        title: "2024.06.29 宝宝要小杯子喝柠檬茶",
        list: [
            { speaker: "child", name: "大宝", content: "爸爸，我要个小小的杯子。（平时给她喝饮料的杯子）" },
            { speaker: "adult", name: "爸爸", content: "要小小的杯子干嘛？" },
            { speaker: "split", name: "分隔", content: "（宝宝看了看桌上妈妈喝剩半杯的冰柠檬茶）" },
            { speaker: "adult", name: "爸爸", content: "要喝它？行，爸爸给你拿小小的杯子。" },
            { speaker: "adult", name: "爸爸", content: "柠檬茶是爸爸的还是妈妈的？" },
            { speaker: "child", name: "大宝", content: "是宝宝的！" }
        ]
    },
    {
        title: "2024.06.29 童言聊肚子",
        list: [
            { speaker: "child", name: "大宝", content: "（指着爸爸的啤酒肚）你有肚子，我也有肚子。" }
        ]
    },
    {
        title: "2024.06.27 大宝说爸爸是黑人",
        context: "弟弟抓妈妈头发，爸爸假装打弟弟中…",
        list: [
            { speaker: "adult", name: "爸爸", content: "要打！（打在自己另一只手上，发出啪啪的声音）" },
            { speaker: "child", name: "大宝", content: "这个人老是打弟弟！这个黑人老是打弟弟！（爸爸穿着黑色衣裤）" }
        ]
    },
    {
        title: "2024.06.27 父女中英趣味问答",
        list: [
            { speaker: "adult", name: "爸爸", content: "宝宝今天出去玩开不开心呀？" },
            { speaker: "child", name: "大宝", content: "胎（开，不会发gkh）心！" },
            { speaker: "adult", name: "爸爸", content: "O不Ok？！" },
            { speaker: "child", name: "大宝", content: "Ok！" },
            { speaker: "adult", name: "爸爸", content: "Hi不Happy？！" },
            { speaker: "child", name: "大宝", content: "Happy！" },
            { speaker: "adult", name: "爸爸", content: "耐不Nice？！" },
            { speaker: "child", name: "大宝", content: "耐细！" },
            { speaker: "adult", name: "爸爸", content: "椰不Yes？！" },
            { speaker: "child", name: "大宝", content: "椰细！" },
            { speaker: "adult", name: "爸爸", content: "Biu不Beautiful？！" },
            { speaker: "child", name: "大宝", content: "比达佛！" }
        ]
    },
    {
        title: "2024.06.10 哄睡觉宝宝只要妈妈",
        context: "哄宝宝睡觉中",
        list: [
            { speaker: "adult", name: "爸爸", content: "宝宝是要爸爸抱抱还是拍拍？" },
            { speaker: "child", name: "大宝", content: "我要妈妈。" },
            { speaker: "adult", name: "爸爸", content: "（无语😓）" }
        ]
    },
    {
        title: "2024.06.06 宝宝故意装作没听见",
        context: "晚上准备睡觉前",
        list: [
            { speaker: "adult", name: "爸爸", content: "爸爸帮宝宝把脚擦干净了，宝宝可就不能下床了啊，听到了吗？（没有回应…）听到了吗？" },
            { speaker: "child", name: "大宝", content: "爸爸，我没听到。（听到了故意说没听到）" }
        ]
    },
    {
        title: "2024.06.06 宝宝说错心情",
        list: [
            { speaker: "child", name: "大宝", content: "（一边喝水一边说话）爸爸，我不胎（开，不会发gkh）心。" },
            { speaker: "adult", name: "爸爸", content: "（很惊讶？！）宝宝为什么不开心呀？" },
            { speaker: "child", name: "大宝", content: "爸爸，我不胎（开）心。" },
            { speaker: "adult", name: "爸爸", content: "（心想是不是吓到了）宝宝，今天出去玩开心吗？" },
            { speaker: "child", name: "大宝", content: "今天出去玩，宝宝好胎（开）心！" }
        ]
    },
    {
        title: "2024.06.06 宝宝背后评价妈妈做饭",
        context: "妈妈站在宝宝后面，宝宝不知道",
        list: [
            { speaker: "adult", name: "爸爸", content: "妈妈做的饭饭香不香？" },
            { speaker: "child", name: "大宝", content: "妈妈做的饭饭不香了。" },
            { speaker: "split", name: "分隔", content: "—（宝宝转身看到妈妈后）—" },
            { speaker: "child", name: "大宝", content: "妈妈做的饭饭好～香～啊！（跑过去抱着妈妈）" },
            { speaker: "adult", name: "爸爸", content: "（白眼，马屁精）" }
        ]
    },
    {
        title: "2024.06.06 爸爸开椰子宝宝要自己喝",
        list: [
            { speaker: "adult", name: "爸爸", content: "爸爸开椰子给宝宝吃。" },
            { speaker: "child", name: "大宝", content: "给宝宝喝！" }
        ]
    },
    {
        title: "2024.05.24 宝宝因被凶说不喜欢妈妈",
        list: [
            { speaker: "adult", name: "爸爸", content: "你喜欢妈妈吗？" },
            { speaker: "child", name: "宝宝", content: "我不喜欢妈妈？" },
            { speaker: "adult", name: "爸爸", content: "为什么？" },
            { speaker: "child", name: "宝宝", content: "因为妈妈凶宝宝了。" }
        ]
    },
    {
        title: "2024.05.23 宝宝赌气不跟妈妈 半夜又黏妈妈",
        list: [
            { speaker: "child", name: "大宝", content: "爸爸，妈妈凶宝宝了！" },
            { speaker: "adult", name: "爸爸", content: "妈妈为什么凶宝宝？" },
            { speaker: "child", name: "大宝", content: "爸爸，妈妈凶宝宝了，妈妈生气了。" },
            { speaker: "adult", name: "爸爸", content: "那你还爱妈妈吗？" },
            { speaker: "child", name: "大宝", content: "我不要爱妈妈了，妈妈生气了。" },
            { speaker: "adult", name: "爸爸", content: "那还要说妈妈做的饭饭好香吗？" },
            { speaker: "child", name: "大宝", content: "不要说妈妈做的饭饭好香了。" },
            { speaker: "adult", name: "爸爸", content: "那你是妈妈的小尾巴，还是爸爸的小尾巴？" },
            { speaker: "child", name: "大宝", content: "我不要做妈妈的小尾巴，我就是爸爸的小尾巴。" },
            { speaker: "split", name: "分隔", content: "—（半夜醒来…）—" },
            { speaker: "child", name: "大宝", content: "爸爸，我要喝水。" },
            { speaker: "adult", name: "爸爸", content: "那你自己去拿，在桌子上。" },
            { speaker: "child", name: "大宝", content: "（喝完水后）爸爸，我要去妈妈那里。" },
            { speaker: "adult", name: "爸爸", content: "妈妈不是凶宝宝了吗？" },
            { speaker: "child", name: "大宝", content: "（装哭）我要去妈妈那里。" },
            { speaker: "adult", name: "爸爸", content: "（白眼…）" }
        ]
    },
    {
        title: "2024.05.22 宝宝怕打雷还帮爸爸捂耳朵",
        context: "打雷了，宝宝很怕雷声",
        list: [
            { speaker: "child", name: "宝宝", content: "（啊！）爸爸，我好怕打雷。" },
            { speaker: "adult", name: "爸爸", content: "要是打雷了，就自己用手捂住耳朵，张开嘴巴。（为宝宝示范怎么捂耳朵）" },
            { speaker: "child", name: "宝宝", content: "知道了。" },
            { speaker: "split", name: "分隔", content: "—（又来雷声了）—" },
            { speaker: "child", name: "宝宝", content: "（吓得大叫一声，并立马捂住耳朵、张开嘴巴。然后，看到我没有捂耳朵）爸爸，快捂住耳朵！（用手拿起我的手帮我捂住耳朵）" },
            { speaker: "adult", name: "爸爸", content: "（臭小子，学得挺快）" }
        ]
    },
    {
        title: "2024.05.01 宝宝催爸爸洗奶瓶",
        context: "宝宝吃完奶粉了，要去洗奶瓶",
        list: [
            { speaker: "adult", name: "妈妈", content: "让爸爸把奶瓶洗了" },
            { speaker: "child", name: "宝宝", content: "（把奶瓶放到了爸爸手中）" },
            { speaker: "adult", name: "爸爸", content: "（接过奶瓶并没有立刻去洗，心里想：待会不会被催吧？）" },
            { speaker: "child", name: "宝宝", content: "快去洗！！！" },
            { speaker: "adult", name: "爸爸", content: "（心里一咯噔）😭😭😭" }
        ]
    }
];