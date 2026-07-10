const islandDefinitions = [
  { id: "start", title: "启蒙岛", subtitle: "一两笔开始，先认识最简单的字", color: "#8bd4b6" },
  { id: "nature-basic", title: "自然岛", subtitle: "太阳、月亮、山水和土地", color: "#86c7ff" },
  { id: "direction", title: "方向岛", subtitle: "认识上下前后和位置", color: "#b6d889" },
  { id: "body", title: "身体岛", subtitle: "从自己的身体认识字", color: "#f2a2b8" },
  { id: "family", title: "家人岛", subtitle: "我、你、他和家人称呼", color: "#f4b76a" },
  { id: "action", title: "动作岛", subtitle: "吃喝看听，说走跑笑", color: "#ffcf70" },
  { id: "nature-more", title: "花草岛", subtitle: "花草树林，风雨河海", color: "#76c884" },
  { id: "animal", title: "动物岛", subtitle: "常见动物一起闯关", color: "#ffc46b" },
  { id: "school", title: "学习岛", subtitle: "读书写字和上学生活", color: "#a7c7ff" },
  { id: "life", title: "生活岛", subtitle: "家门车路，衣食住行", color: "#d0a7ff" }
];

const wordGroups = [
  [
    word("yi", "一", "yī", "一个", "我有一个苹果。", "最简单的一横。", "field", 1, "wǒ yǒu yī gè píng guǒ.", ["横"]),
    word("er_two", "二", "èr", "二月", "二月有春风。", "两横排在一起。", "wind", 1, "èr yuè yǒu chūn fēng.", ["横", "横"]),
    word("san", "三", "sān", "三个", "三朵花开了。", "三横从上到下。", "flower", 1, "sān duǒ huā kāi le.", ["横", "横", "横"]),
    word("shi_ten", "十", "shí", "十个", "十个小朋友排队。", "一横一竖交朋友。", "person", 1, "shí gè xiǎo péng yǒu pái duì.", ["横", "竖"]),
    word("ren", "人", "rén", "大人", "人可以走路。", "像一个人站着。", "person", 1, "rén kě yǐ zǒu lù.", ["撇", "捺"]),
    word("ba_eight", "八", "bā", "八个", "八只小手拍拍。", "两笔向两边分开。", "hand", 1, "bā zhī xiǎo shǒu pāi pāi.", ["撇", "捺"]),
    word("ru", "入", "rù", "入口", "小鸟飞入树林。", "两笔靠在一起。", "bird", 1, "xiǎo niǎo fēi rù shù lín.", ["撇", "捺"]),
    word("da_big", "大", "dà", "大山", "我看见大山。", "人张开手变大。", "person", 1, "wǒ kàn jiàn dà shān.", ["横", "撇", "捺"]),
    word("xiao_small", "小", "xiǎo", "小草", "小草从土里钻出来。", "中间一竖，两边两点。", "grass", 1, "xiǎo cǎo cóng tǔ lǐ zuān chū lái.", ["竖钩", "撇", "点"]),
    word("kou", "口", "kǒu", "小口", "用口说话。", "像张开的嘴巴。", "mouth", 1, "yòng kǒu shuō huà.", ["竖", "横折", "横"])
  ],
  [
    word("ri", "日", "rì", "太阳", "太阳出来了。", "像一轮圆圆的太阳。", "sun", 2, "tài yáng chū lái le.", ["竖", "横折", "横", "横"]),
    word("yue", "月", "yuè", "月亮", "月亮弯弯挂天上。", "像弯弯的月牙。", "moon", 2, "yuè liang wān wān guà tiān shàng.", ["撇", "横折钩", "横", "横"]),
    word("shan", "山", "shān", "大山", "山上有白云。", "像三座山峰。", "mountain", 2, "shān shàng yǒu bái yún.", ["竖", "竖折", "竖"]),
    word("shui", "水", "shuǐ", "喝水", "小鱼住在水里。", "像水流向两边。", "water", 2, "xiǎo yú zhù zài shuǐ lǐ.", ["竖钩", "横撇", "撇", "捺"]),
    word("huo", "火", "huǒ", "火苗", "火苗轻轻跳。", "像跳动的小火苗。", "sun", 2, "huǒ miáo qīng qīng tiào.", ["点", "撇", "撇", "捺"]),
    word("mu_tree", "木", "mù", "树木", "一棵小树是木。", "像树干和树枝。", "tree", 2, "yī kē xiǎo shù shì mù.", ["横", "竖", "撇", "捺"]),
    word("tu", "土", "tǔ", "泥土", "小树长在土里。", "像地面上冒出一株芽。", "earth", 2, "xiǎo shù zhǎng zài tǔ lǐ.", ["横", "竖", "横"]),
    word("tian_field", "田", "tián", "田地", "田里长出禾苗。", "像分成四块的田地。", "field", 2, "tián lǐ zhǎng chū hé miáo.", ["竖", "横折", "横", "竖", "横"]),
    word("tian_sky", "天", "tiān", "天空", "天空很蓝。", "人在上，天空更高。", "sky", 2, "tiān kōng hěn lán.", ["横", "横", "撇", "捺"]),
    word("yun", "云", "yún", "白云", "白云慢慢飘。", "像天上的云朵。", "cloud", 2, "bái yún màn màn piāo.", ["横", "横", "撇折", "点"])
  ],
  [
    word("shang", "上", "shàng", "上面", "小鸟飞到树上。", "一竖站在横上。", "bird", 3, "xiǎo niǎo fēi dào shù shàng.", ["竖", "横", "横"]),
    word("xia", "下", "xià", "下面", "雨点落下来。", "一横下面有点。", "rain", 3, "yǔ diǎn luò xià lái.", ["横", "竖", "点"]),
    word("zhong", "中", "zhōng", "中间", "花在中间开。", "一竖穿过口。", "flower", 3, "huā zài zhōng jiān kāi.", ["竖", "横折", "横", "竖"]),
    word("zuo", "左", "zuǒ", "左手", "左手拿书。", "左边有一只手。", "hand", 3, "zuǒ shǒu ná shū.", ["横", "撇", "横", "竖", "横"]),
    word("you_right", "右", "yòu", "右手", "右手会画画。", "右边有一个口。", "hand", 3, "yòu shǒu huì huà huà.", ["横", "撇", "竖", "横折", "横"]),
    word("li_inside", "里", "lǐ", "里面", "小鱼在水里。", "像田里有一条路。", "field", 3, "xiǎo yú zài shuǐ lǐ.", ["竖", "横折", "横", "横", "竖", "横", "横"]),
    word("wai", "外", "wài", "外面", "小猫在门外。", "里面和外面相对。", "person", 3, "xiǎo māo zài mén wài.", ["撇", "横撇", "点", "竖", "点"]),
    word("qian", "前", "qián", "前面", "我走在前面。", "前面就是向前的方向。", "person", 3, "wǒ zǒu zài qián miàn.", ["点", "撇", "横", "竖", "横折钩", "横", "横", "竖", "竖钩"]),
    word("hou", "后", "hòu", "后面", "妹妹跟在后面。", "后面就是身后的方向。", "person", 3, "mèi mei gēn zài hòu miàn.", ["撇", "撇", "横", "竖", "横折", "横"]),
    word("fang", "方", "fāng", "方向", "太阳升起的方向很亮。", "一点一横，再向下展开。", "sun", 3, "tài yáng shēng qǐ de fāng xiàng hěn liàng.", ["点", "横", "横折钩", "撇"])
  ],
  [
    word("shou", "手", "shǒu", "小手", "小手会画画。", "像伸开的手。", "hand", 4, "xiǎo shǒu huì huà huà.", ["撇", "横", "横", "竖钩"]),
    word("mu_eye", "目", "mù", "目光", "目就是眼睛。", "像一只眼睛。", "eye", 4, "mù jiù shì yǎn jing.", ["竖", "横折", "横", "横", "横"]),
    word("er", "耳", "ěr", "耳朵", "耳朵听声音。", "像一只耳朵。", "ear", 4, "ěr duo tīng shēng yīn.", ["横", "竖", "竖", "横", "横", "横"]),
    word("zu", "足", "zú", "足球", "用足踢球。", "像脚和脚趾。", "foot", 4, "yòng zú tī qiú.", ["竖", "横折", "横", "竖", "横", "撇", "捺"]),
    word("ya", "牙", "yá", "牙齿", "我每天刷牙。", "像一颗小牙齿。", "mouth", 4, "wǒ měi tiān shuā yá.", ["横", "撇折", "竖钩", "撇"]),
    word("xin", "心", "xīn", "开心", "我心里很开心。", "像一颗小心。", "person", 4, "wǒ xīn lǐ hěn kāi xīn.", ["点", "斜钩", "点", "点"]),
    word("tou", "头", "tóu", "头发", "我低头看字。", "头在身体最上面。", "person", 4, "wǒ dī tóu kàn zì.", ["点", "点", "横", "撇", "点"]),
    word("shen", "身", "shēn", "身体", "身体要坐直。", "像人的身体。", "person", 4, "shēn tǐ yào zuò zhí.", ["撇", "竖", "横折钩", "横", "横", "横", "撇"]),
    word("yan", "眼", "yǎn", "眼睛", "眼睛看见大山。", "目字旁和右边合在一起。", "eye", 4, "yǎn jing kàn jiàn dà shān.", ["竖", "横折", "横", "横", "横", "横折", "横", "横", "竖提", "撇", "捺"]),
    word("lian", "脸", "liǎn", "笑脸", "妹妹露出笑脸。", "月字旁加上右边。", "person", 4, "mèi mei lù chū xiào liǎn.", ["撇", "横折钩", "横", "横", "撇", "捺", "横", "点", "点", "撇", "横"])
  ],
  [
    word("ba_father", "爸", "bà", "爸爸", "爸爸陪我读书。", "上面像父，下面是巴。", "person", 5, "bà ba péi wǒ dú shū.", ["撇", "点", "撇", "捺", "横折", "竖", "横", "竖弯钩"]),
    word("ma_mother", "妈", "mā", "妈妈", "妈妈给我讲故事。", "女字旁和马组成妈。", "person", 5, "mā ma gěi wǒ jiǎng gù shi.", ["撇点", "撇", "横", "横折", "竖折折钩", "横"]),
    word("ge", "哥", "gē", "哥哥", "哥哥教我写字。", "两个可叠在一起。", "person", 5, "gē ge jiāo wǒ xiě zì.", ["横", "竖", "横折", "横", "竖", "横", "竖", "横折", "横", "竖钩"]),
    word("jie", "姐", "jiě", "姐姐", "姐姐和我看书。", "女字旁加且。", "person", 5, "jiě jie hé wǒ kàn shū.", ["撇点", "撇", "横", "竖", "横折", "横", "横", "横"]),
    word("di", "弟", "dì", "弟弟", "弟弟学会了山字。", "上面两点，下面有弯钩。", "person", 5, "dì di xué huì le shān zì.", ["点", "撇", "横折", "横", "竖折折钩", "竖", "撇"]),
    word("mei", "妹", "mèi", "妹妹", "妹妹喜欢小鱼。", "女字旁加未。", "person", 5, "mèi mei xǐ huān xiǎo yú.", ["撇点", "撇", "横", "横", "横", "竖", "撇", "捺"]),
    word("wo", "我", "wǒ", "我们", "我会认汉字。", "表示自己。", "person", 5, "wǒ huì rèn hàn zì.", ["撇", "横", "竖钩", "提", "斜钩", "撇", "点"]),
    word("ni", "你", "nǐ", "你好", "你和我一起玩。", "单人旁加尔。", "person", 5, "nǐ hé wǒ yì qǐ wán.", ["撇", "竖", "撇", "横撇", "竖钩", "撇", "点"]),
    word("ta_he", "他", "tā", "他们", "他在前面跑。", "单人旁加也。", "person", 5, "tā zài qián miàn pǎo.", ["撇", "竖", "横折钩", "竖", "竖弯钩"]),
    word("ta_she", "她", "tā", "她们", "她在花边笑。", "女字旁加也。", "person", 5, "tā zài huā biān xiào.", ["撇点", "撇", "横", "横折钩", "竖", "竖弯钩"])
  ],
  [
    word("chi", "吃", "chī", "吃饭", "小羊低头吃草。", "口字旁表示和嘴有关。", "mouth", 6, "xiǎo yáng dī tóu chī cǎo.", ["竖", "横折", "横", "撇", "横", "横折弯钩"]),
    word("he_drink", "喝", "hē", "喝水", "我每天喝水。", "口字旁加右边。", "water", 6, "wǒ měi tiān hē shuǐ.", ["竖", "横折", "横", "竖", "横折", "横", "横", "撇", "横折钩", "撇", "点", "竖折"]),
    word("kan", "看", "kàn", "看见", "我看见白云。", "手在目上就是看。", "eye", 6, "wǒ kàn jiàn bái yún.", ["撇", "横", "横", "撇", "竖", "横折", "横", "横", "横"]),
    word("ting", "听", "tīng", "听见", "耳朵听声音。", "口字旁加斤。", "ear", 6, "ěr duo tīng shēng yīn.", ["竖", "横折", "横", "撇", "撇", "横", "竖"]),
    word("shuo", "说", "shuō", "说话", "我会说一句话。", "言字旁表示说话。", "mouth", 6, "wǒ huì shuō yí jù huà.", ["点", "横折提", "点", "撇", "竖", "横折", "横", "撇", "竖弯钩"]),
    word("zou", "走", "zǒu", "走路", "人可以走路。", "上面土，下面像脚步。", "foot", 6, "rén kě yǐ zǒu lù.", ["横", "竖", "横", "竖", "横", "撇", "捺"]),
    word("pao", "跑", "pǎo", "跑步", "小马跑得快。", "足字旁表示脚的动作。", "horse", 6, "xiǎo mǎ pǎo de kuài.", ["竖", "横折", "横", "竖", "横", "撇", "捺", "撇", "横折钩", "横折", "横", "竖弯钩"]),
    word("xiao_laugh", "笑", "xiào", "笑脸", "我露出笑脸。", "竹字头下面是夭。", "person", 6, "wǒ lù chū xiào liǎn.", ["撇", "横", "点", "撇", "横", "点", "撇", "横", "撇", "捺"]),
    word("ku", "哭", "kū", "哭声", "宝宝不哭了。", "两个口下面有大。", "mouth", 6, "bǎo bao bù kū le.", ["竖", "横折", "横", "竖", "横折", "横", "横", "撇", "捺", "点"]),
    word("jiao", "叫", "jiào", "叫声", "小鸟叫得真好听。", "口字旁表示声音。", "bird", 6, "xiǎo niǎo jiào de zhēn hǎo tīng.", ["竖", "横折", "横", "竖提", "竖"])
  ],
  [
    word("hua", "花", "huā", "花朵", "花朵开了。", "草字头下有变化。", "flower", 7, "huā duǒ kāi le.", ["横", "竖", "竖", "撇", "竖", "撇", "竖弯钩"]),
    word("cao", "草", "cǎo", "小草", "小草从土里钻出来。", "上面像草叶。", "grass", 7, "xiǎo cǎo cóng tǔ lǐ zuān chū lái.", ["横", "竖", "竖", "竖", "横折", "横", "横", "横", "竖"]),
    word("lin", "林", "lín", "树林", "两棵树成了林。", "两个木站在一起。", "woods", 7, "liǎng kē shù chéng le lín.", ["横", "竖", "撇", "点", "横", "竖", "撇", "捺"]),
    word("sen", "森", "sēn", "森林", "很多树是森林。", "三个木，树更多。", "forest", 7, "hěn duō shù shì sēn lín.", ["横", "竖", "撇", "捺", "横", "竖", "撇", "点", "横", "竖", "撇", "捺"]),
    word("zhu", "竹", "zhú", "竹子", "竹子一节一节长。", "像两根竹枝。", "bamboo", 7, "zhú zi yī jié yī jié zhǎng.", ["撇", "横", "竖", "撇", "横", "竖钩"]),
    word("shi", "石", "shí", "石头", "石头圆圆的。", "像山边的一块石头。", "stone", 7, "shí tou yuán yuán de.", ["横", "撇", "竖", "横折", "横"]),
    word("yu_rain", "雨", "yǔ", "下雨", "雨点落下来。", "像云下的小雨点。", "rain", 7, "yǔ diǎn luò xià lái.", ["横", "竖", "横折钩", "竖", "点", "点", "点", "点"]),
    word("feng", "风", "fēng", "大风", "风吹动小草。", "像风吹过的弯线。", "wind", 7, "fēng chuī dòng xiǎo cǎo.", ["撇", "横斜钩", "撇", "点"]),
    word("he_river", "河", "hé", "小河", "小河向前流。", "三点水和可组成河。", "river", 7, "xiǎo hé xiàng qián liú.", ["点", "点", "提", "横", "竖", "横折", "横", "竖钩"]),
    word("hai", "海", "hǎi", "大海", "大海蓝蓝的。", "三点水表示和水有关。", "water", 7, "dà hǎi lán lán de.", ["点", "点", "提", "撇", "横", "竖折", "横折钩", "点", "横", "点"])
  ],
  [
    word("niao", "鸟", "niǎo", "小鸟", "小鸟飞上天。", "像有翅膀的小鸟。", "bird", 8, "xiǎo niǎo fēi shàng tiān.", ["撇", "横折钩", "点", "竖折折钩", "横"]),
    word("yu_fish", "鱼", "yú", "小鱼", "小鱼游来游去。", "像一条有尾巴的鱼。", "fish", 8, "xiǎo yú yóu lái yóu qù.", ["撇", "横撇", "竖", "横折", "横", "竖", "横", "横"]),
    word("ma", "马", "mǎ", "小马", "小马跑得快。", "像马的身体和腿。", "horse", 8, "xiǎo mǎ pǎo de kuài.", ["横折", "竖折折钩", "横"]),
    word("niu", "牛", "niú", "水牛", "牛在田边走。", "像有角的牛头。", "cow", 8, "niú zài tián biān zǒu.", ["撇", "横", "横", "竖"]),
    word("yang", "羊", "yáng", "小羊", "小羊咩咩叫。", "像弯弯的羊角。", "sheep", 8, "xiǎo yáng miē miē jiào.", ["点", "撇", "横", "横", "横", "竖"]),
    word("chong", "虫", "chóng", "小虫", "小虫爬呀爬。", "像一只小虫。", "bug", 8, "xiǎo chóng pá ya pá.", ["竖", "横折", "横", "竖", "横", "点"]),
    word("quan", "犬", "quǎn", "小犬", "小犬在门口坐。", "犬和狗有关。", "person", 8, "xiǎo quǎn zài mén kǒu zuò.", ["横", "撇", "捺", "点"]),
    word("mao_cat", "猫", "māo", "小猫", "小猫在门外。", "反犬旁加苗。", "cow", 8, "xiǎo māo zài mén wài.", ["撇", "弯钩", "撇", "横", "竖", "竖", "竖", "横折", "横", "竖", "横"]),
    word("ya_duck", "鸭", "yā", "鸭子", "鸭子在水里游。", "甲和鸟组成鸭。", "bird", 8, "yā zi zài shuǐ lǐ yóu.", ["竖", "横折", "横", "横", "竖", "撇", "横折钩", "点", "竖折折钩", "横"]),
    word("e_goose", "鹅", "é", "白鹅", "白鹅在河边走。", "我和鸟组成鹅。", "bird", 8, "bái é zài hé biān zǒu.", ["撇", "横", "竖钩", "提", "斜钩", "撇", "点", "撇", "横折钩", "点", "竖折折钩", "横"])
  ],
  [
    word("xue", "学", "xué", "学习", "我爱学习汉字。", "上面像屋顶，下面是子。", "field", 9, "wǒ ài xué xí hàn zì.", ["点", "点", "撇", "点", "横撇", "横撇", "竖钩", "横"]),
    word("shu_book", "书", "shū", "看书", "姐姐和我看书。", "像一本打开的书。", "field", 9, "jiě jie hé wǒ kàn shū.", ["横折", "横折钩", "竖", "点"]),
    word("zi", "字", "zì", "汉字", "我会认汉字。", "屋顶下面有子。", "field", 9, "wǒ huì rèn hàn zì.", ["点", "点", "横撇", "横撇", "竖钩", "横"]),
    word("hua_draw", "画", "huà", "画画", "我用小手画画。", "里面像一幅画。", "field", 9, "wǒ yòng xiǎo shǒu huà huà.", ["横", "竖", "横折", "横", "竖", "横", "竖折", "竖"]),
    word("du", "读", "dú", "读书", "爸爸陪我读书。", "言字旁表示读出来。", "mouth", 9, "bà ba péi wǒ dú shū.", ["点", "横折提", "横", "竖", "横撇", "点", "点", "横", "撇", "点"]),
    word("xie", "写", "xiě", "写字", "哥哥教我写字。", "一笔一笔写出来。", "field", 9, "gē ge jiāo wǒ xiě zì.", ["点", "横撇", "横", "竖折折钩", "横"]),
    word("ke", "课", "kè", "上课", "我们一起上课。", "言字旁加果。", "mouth", 9, "wǒ men yì qǐ shàng kè.", ["点", "横折提", "竖", "横折", "横", "横", "横", "竖", "撇", "捺"]),
    word("xiao_school", "校", "xiào", "学校", "学校里有很多书。", "木字旁加交。", "tree", 9, "xué xiào lǐ yǒu hěn duō shū.", ["横", "竖", "撇", "点", "点", "横", "撇", "点", "撇", "捺"]),
    word("wen", "文", "wén", "语文", "我喜欢语文课。", "一点一横再撇捺。", "field", 9, "wǒ xǐ huān yǔ wén kè.", ["点", "横", "撇", "捺"]),
    word("zhi", "纸", "zhǐ", "白纸", "我在白纸上画太阳。", "绞丝旁加氏。", "field", 9, "wǒ zài bái zhǐ shàng huà tài yáng.", ["撇折", "撇折", "提", "撇", "竖提", "横", "斜钩"])
  ],
  [
    word("jia", "家", "jiā", "回家", "我和妈妈回家。", "屋顶下面有小猪形。", "person", 10, "wǒ hé mā ma huí jiā.", ["点", "点", "横撇", "横", "撇", "弯钩", "撇", "撇", "撇", "捺"]),
    word("men", "门", "mén", "大门", "小猫在门外。", "像一扇门。", "mouth", 10, "xiǎo māo zài mén wài.", ["点", "竖", "横折钩"]),
    word("fang_house", "房", "fáng", "房子", "房子里很温暖。", "户字头加方。", "field", 10, "fáng zi lǐ hěn wēn nuǎn.", ["点", "横折", "横", "撇", "点", "横", "横折钩", "撇"]),
    word("che", "车", "chē", "小车", "小车在路上走。", "像有轮子的车。", "field", 10, "xiǎo chē zài lù shàng zǒu.", ["横", "撇折", "横", "竖"]),
    word("lu", "路", "lù", "马路", "我在路边看花。", "足字旁和各组成路。", "foot", 10, "wǒ zài lù biān kàn huā.", ["竖", "横折", "横", "竖", "横", "撇", "捺", "撇", "横撇", "捺", "竖", "横折", "横"]),
    word("deng", "灯", "dēng", "小灯", "小灯亮了。", "火字旁加丁。", "sun", 10, "xiǎo dēng liàng le.", ["点", "撇", "撇", "点", "横", "竖钩"]),
    word("mi", "米", "mǐ", "大米", "碗里有大米。", "像散开的米粒。", "field", 10, "wǎn lǐ yǒu dà mǐ.", ["点", "撇", "横", "竖", "撇", "捺"]),
    word("mian", "面", "miàn", "面条", "我吃一碗面。", "外框里有横竖。", "field", 10, "wǒ chī yì wǎn miàn.", ["横", "撇", "竖", "横折", "竖", "竖", "横", "横", "横"]),
    word("yi_clothes", "衣", "yī", "衣服", "我穿上新衣服。", "像衣服的样子。", "person", 10, "wǒ chuān shàng xīn yī fu.", ["点", "横", "撇", "竖提", "撇", "捺"]),
    word("wan", "玩", "wán", "玩具", "你和我一起玩。", "王字旁加元。", "person", 10, "nǐ hé wǒ yì qǐ wán.", ["横", "横", "竖", "提", "横", "横", "撇", "竖弯钩"])
  ]
];

const islands = islandDefinitions.map((island, index) => ({
  ...island,
  words: wordGroups[index]
}));

function word(id, char, pinyin, name, sentence, hint, picture, difficulty, reading, strokes) {
  return { id, char, pinyin, name, sentence, hint, picture, difficulty, reading, strokes };
}

const allWords = islands.flatMap((island, islandIndex) =>
  island.words.map((item, wordIndex) => ({
    ...item,
    islandId: island.id,
    islandTitle: island.title,
    islandColor: island.color,
    order: islandIndex * 100 + wordIndex
  }))
);

const wordById = new Map(allWords.map((item) => [item.id, item]));
const steps = [
  { id: "animation", title: "变一变" },
  { id: "listen", title: "听一听" },
  { id: "find", title: "找一找" },
  { id: "trace", title: "描一描" },
  { id: "use", title: "用一用" }
];

const strokeOrders = {
  ri: ["竖", "横折", "横", "横"],
  yue: ["撇", "横折钩", "横", "横"],
  yun: ["横", "横", "撇折", "点"],
  yu_rain: ["横", "竖", "横折钩", "竖", "点", "点", "点", "点"],
  feng: ["撇", "横斜钩", "撇", "点"],
  tian_sky: ["横", "横", "撇", "捺"],
  shan: ["竖", "竖折", "竖"],
  shui: ["竖钩", "横撇", "撇", "捺"],
  chuan: ["撇", "竖", "竖"],
  shi: ["横", "撇", "竖", "横折", "横"],
  tian_field: ["竖", "横折", "横", "竖", "横"],
  tu: ["横", "竖", "横"],
  mu_tree: ["横", "竖", "撇", "捺"],
  lin: ["横", "竖", "撇", "点", "横", "竖", "撇", "捺"],
  sen: ["横", "竖", "撇", "捺", "横", "竖", "撇", "点", "横", "竖", "撇", "捺"],
  cao: ["横", "竖", "竖", "竖", "横折", "横", "横", "横", "竖"],
  hua: ["横", "竖", "竖", "撇", "竖", "撇", "竖弯钩"],
  zhu: ["撇", "横", "竖", "撇", "横", "竖钩"],
  niao: ["撇", "横折钩", "点", "竖折折钩", "横"],
  yu_fish: ["撇", "横撇", "竖", "横折", "横", "竖", "横", "横"],
  ma: ["横折", "竖折折钩", "横"],
  niu: ["撇", "横", "横", "竖"],
  yang: ["点", "撇", "横", "横", "横", "竖"],
  chong: ["竖", "横折", "横", "竖", "横", "点"],
  ren: ["撇", "捺"],
  kou: ["竖", "横折", "横"],
  shou: ["撇", "横", "横", "竖钩"],
  mu_eye: ["竖", "横折", "横", "横", "横"],
  er: ["横", "竖", "竖", "横", "横", "横"],
  zu: ["竖", "横折", "横", "竖", "横", "撇", "捺"]
};

const sentenceReadings = {
  ri: "tài yáng chū lái le.",
  yue: "yuè liang wān wān guà tiān shàng.",
  yun: "bái yún màn màn piāo.",
  yu_rain: "yǔ diǎn luò xià lái.",
  feng: "fēng chuī dòng xiǎo cǎo.",
  tian_sky: "tiān kōng hěn lán.",
  shan: "wǒ kàn jiàn dà shān.",
  shui: "xiǎo yú zhù zài shuǐ lǐ.",
  chuan: "hé chuān xiàng qián liú.",
  shi: "shí tou yuán yuán de.",
  tian_field: "tián lǐ zhǎng chū hé miáo.",
  tu: "xiǎo shù zhǎng zài tǔ lǐ.",
  mu_tree: "yī kē xiǎo shù shì mù.",
  lin: "liǎng kē shù chéng le lín.",
  sen: "hěn duō shù shì sēn lín.",
  cao: "xiǎo cǎo cóng tǔ lǐ zuān chū lái.",
  hua: "huā duǒ kāi le.",
  zhu: "zhú zi yī jié yī jié zhǎng.",
  niao: "xiǎo niǎo fēi shàng tiān.",
  yu_fish: "xiǎo yú yóu lái yóu qù.",
  ma: "xiǎo mǎ pǎo de kuài.",
  niu: "niú zài tián biān zǒu.",
  yang: "xiǎo yáng miē miē jiào.",
  chong: "xiǎo chóng pá ya pá.",
  ren: "rén kě yǐ zǒu lù.",
  kou: "yòng kǒu shuō huà.",
  shou: "xiǎo shǒu huì huà huà.",
  mu_eye: "mù jiù shì yǎn jing.",
  er: "ěr duo tīng shēng yīn.",
  zu: "yòng zú tī qiú."
};

const pinyinMethods = [
  {
    title: "1. 听口型",
    text: "先听一遍，再看嘴巴怎么张开。3~4 岁可以只听和跟读。"
  },
  {
    title: "2. 练四声",
    text: "用手比划声调：一声平，二声扬，三声拐弯，四声落下。"
  },
  {
    title: "3. 声韵相拼",
    text: "把声母和韵母慢慢拼起来，比如 b + a = ba。"
  },
  {
    title: "4. 连到汉字",
    text: "每个拼音都配一个熟悉的词，把声音和意思一起记住。"
  }
];

const pinyinMissions = [
  {
    groupId: "initials",
    title: "声母侦探",
    text: "找出 5 个开头声音，像 b、p、m 这样短短的声音。",
    chant: "我是声母小侦探，听见开头我就站。"
  },
  {
    groupId: "finals",
    title: "口型魔法",
    text: "观察嘴巴是张大、变圆，还是笑起来。",
    chant: "嘴巴变一变，声音就出现。"
  },
  {
    groupId: "tones",
    title: "声调过山车",
    text: "用手指画出一声、二声、三声、四声。",
    chant: "平、扬、拐弯、落，四声我会读。"
  }
];

const pronunciationGuides = {
  initials: [
    { visual: "lips", title: "嘴唇合上", text: "b、p、m 先轻轻闭嘴唇，再把声音放出来。" },
    { visual: "teeth", title: "牙齿轻碰", text: "f 要让上牙轻轻碰下唇，不要咬太用力。" },
    { visual: "tongue", title: "舌尖点点", text: "d、t、n、l 用舌尖轻轻点上面。" },
    { visual: "curl", title: "舌头卷一点", text: "zh、ch、sh、r 舌头往后卷一点点。" }
  ],
  finals: [
    { visual: "open", title: "张大嘴", text: "a 像说“啊”，嘴巴张大，声音放出来。" },
    { visual: "round", title: "嘴巴圆", text: "o、u、ü 嘴巴要圆，像吹小泡泡。" },
    { visual: "smile", title: "嘴角笑", text: "i 嘴角向两边拉，像轻轻微笑。" },
    { visual: "nasal", title: "鼻音收尾", text: "an、en、ang、eng 结尾时让鼻子也帮忙。" }
  ],
  tones: [
    { visual: "tone1", title: "一声平", text: "ā 像小车平平开过去。" },
    { visual: "tone2", title: "二声扬", text: "á 像小飞机往上飞。" },
    { visual: "tone3", title: "三声拐弯", text: "ǎ 先下坡，再上坡。" },
    { visual: "tone4", title: "四声落", text: "à 像小球往下落。" }
  ],
  spelling: [
    { visual: "train", title: "声母车头", text: "声母在前面，像小火车的车头。" },
    { visual: "train", title: "韵母车厢", text: "韵母跟在后面，拉成长一点的声音。" },
    { visual: "tone2", title: "加上声调", text: "最后戴上声调帽子，读得更准确。" }
  ]
};

const pinyinTrainCombos = [
  { initial: "b", final: "a", syllable: "bā", sample: "八", chant: "b，a，bā，八。" },
  { initial: "m", final: "a", syllable: "mā", sample: "妈", chant: "m，a，mā，妈。" },
  { initial: "d", final: "a", syllable: "dà", sample: "大", chant: "d，a，dà，大。" },
  { initial: "x", final: "i", syllable: "xī", sample: "西", chant: "x，i，xī，西。" },
  { initial: "sh", final: "ui", syllable: "shuǐ", sample: "水", chant: "sh，ui，shuǐ，水。" },
  { initial: "h", final: "ua", syllable: "huā", sample: "花", chant: "h，ua，huā，花。" }
];

const toneChallenges = [
  { sound: "mā", sample: "妈", tone: 1, hint: "声音平平走" },
  { sound: "má", sample: "麻", tone: 2, hint: "声音往上扬" },
  { sound: "mǎ", sample: "马", tone: 3, hint: "先下再上" },
  { sound: "mà", sample: "骂", tone: 4, hint: "声音往下落" },
  { sound: "bā", sample: "八", tone: 1, hint: "平平的一声" },
  { sound: "bà", sample: "爸", tone: 4, hint: "落下的四声" }
];

const toneTracks = [
  { tone: 1, label: "一声", visual: "tone1", text: "平平走" },
  { tone: 2, label: "二声", visual: "tone2", text: "往上扬" },
  { tone: 3, label: "三声", visual: "tone3", text: "拐个弯" },
  { tone: 4, label: "四声", visual: "tone4", text: "往下落" }
];

const pinyinChants = [
  {
    title: "单韵母拍手歌",
    text: "a o e，张大嘴，圆圆嘴，扁扁嘴。",
    speak: "a o e，张大嘴，圆圆嘴，扁扁嘴。"
  },
  {
    title: "四声小滑梯",
    text: "ā á ǎ à，平、扬、拐弯、落下。",
    speak: "ā á ǎ à，平，扬，拐弯，落下。"
  },
  {
    title: "拼读小火车",
    text: "声母在前跑，韵母跟后面，声调戴帽子。",
    speak: "声母在前跑，韵母跟后面，声调戴帽子。"
  }
];

const pinyinGroups = [
  {
    id: "initials",
    title: "声母",
    subtitle: "先练开头的声音",
    items: [
      py("b", "bō", "播", "像轻轻爆开的小声音"),
      py("p", "pō", "坡", "送出一口气"),
      py("m", "mō", "摸", "嘴唇闭起来"),
      py("f", "fō", "佛", "上牙轻碰下唇"),
      py("d", "dē", "得", "舌尖轻点"),
      py("t", "tē", "特", "舌尖送气"),
      py("n", "nē", "呢", "声音从鼻子走"),
      py("l", "lē", "勒", "舌尖轻轻放下"),
      py("g", "gē", "哥", "喉咙后面发声"),
      py("k", "kē", "颗", "后面送出气"),
      py("h", "hē", "喝", "像哈一口气"),
      py("j", "jī", "鸡", "舌面靠前"),
      py("q", "qī", "七", "轻轻送气"),
      py("x", "xī", "西", "像细细的风"),
      py("zh", "zhī", "知", "卷舌一点"),
      py("ch", "chī", "吃", "卷舌送气"),
      py("sh", "shī", "诗", "像小声嘘"),
      py("r", "rì", "日", "舌头卷起一点"),
      py("z", "zī", "字", "舌尖向前"),
      py("c", "cī", "刺", "舌尖送气"),
      py("s", "sī", "丝", "细细的声音"),
      py("y", "yī", "衣", "像 i 的朋友"),
      py("w", "wū", "屋", "像 u 的朋友")
    ]
  },
  {
    id: "finals",
    title: "韵母",
    subtitle: "练会声音的尾巴",
    items: [
      py("a", "ā", "啊", "嘴巴张大"),
      py("o", "ō", "喔", "嘴巴圆圆"),
      py("e", "ē", "鹅", "嘴巴扁一点"),
      py("i", "yī", "衣", "嘴角向两边"),
      py("u", "wū", "屋", "嘴巴撮圆"),
      py("ü", "yū", "鱼", "像吹小泡泡"),
      py("ai", "āi", "挨", "a 滑到 i"),
      py("ei", "ēi", "诶", "e 滑到 i"),
      py("ui", "wēi", "微", "u 滑到 i"),
      py("ao", "āo", "凹", "a 滑到 o"),
      py("ou", "ōu", "欧", "o 滑到 u"),
      py("iu", "yōu", "优", "i 滑到 u"),
      py("ie", "yē", "椰", "i 滑到 e"),
      py("üe", "yuē", "约", "ü 滑到 e"),
      py("er", "ér", "儿", "舌头轻轻卷"),
      py("an", "ān", "安", "前鼻音"),
      py("en", "ēn", "恩", "前鼻音"),
      py("in", "yīn", "音", "前鼻音"),
      py("un", "wēn", "温", "前鼻音"),
      py("ün", "yūn", "晕", "前鼻音"),
      py("ang", "āng", "昂", "后鼻音"),
      py("eng", "ēng", "灯", "后鼻音"),
      py("ing", "yīng", "鹰", "后鼻音"),
      py("ong", "ōng", "翁", "后鼻音")
    ]
  },
  {
    id: "tones",
    title: "四声",
    subtitle: "同一个音，声调一变意思也变",
    items: [
      py("mā", "mā", "妈", "一声：平平走"),
      py("má", "má", "麻", "二声：往上扬"),
      py("mǎ", "mǎ", "马", "三声：先下再上"),
      py("mà", "mà", "骂", "四声：往下落"),
      py("bā", "bā", "八", "一声平"),
      py("bá", "bá", "拔", "二声扬"),
      py("bǎ", "bǎ", "把", "三声拐弯"),
      py("bà", "bà", "爸", "四声落")
    ]
  },
  {
    id: "spelling",
    title: "拼读",
    subtitle: "声母和韵母牵手变成音节",
    items: [
      py("b + a", "bā", "八", "b 和 a 牵手：ba"),
      py("m + a", "mā", "妈", "m 和 a 牵手：ma"),
      py("d + a", "dà", "大", "d 和 a 牵手：da"),
      py("x + i", "xī", "西", "x 和 i 牵手：xi"),
      py("sh + ui", "shuǐ", "水", "sh 和 ui 牵手：shui"),
      py("m + u", "mù", "木", "m 和 u 牵手：mu"),
      py("y + un", "yún", "云", "y 和 un 牵手：yun"),
      py("h + ua", "huā", "花", "h 和 ua 牵手：hua")
    ]
  }
];

function py(label, sound, sample, tip) {
  return { label, sound, sample, tip };
}

const storageKey = "ziran-web-progress-v1";
const pinyinStarsKey = "ziran-pinyin-stars-v1";
const view = document.querySelector("#view");
const tabs = document.querySelectorAll(".tab");
const soundToggle = document.querySelector("#soundToggle");

let route = "home";
let routeWordId = allWords[0].id;
let currentStep = "animation";
let currentStrokeIndex = 0;
let animationTimer = null;
let selectedChoice = "";
let choiceResult = "";
let matchDeck = [];
let matchSelected = [];
let matchMoves = 0;
let matchMessage = "点一个汉字，再点它的拼音词语。";
let selectedPinyinGroup = "initials";
let pinyinStars = readPinyinStars();
let pinyinTrainIndex = 0;
let toneChallengeIndex = 0;
let toneGameMessage = "听一听，帮声音选一条声调轨道。";
let soundEnabled = true;

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.textContent = soundEnabled ? "音" : "静";
  soundToggle.setAttribute("aria-label", soundEnabled ? "声音已开启" : "声音已关闭");
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => navigate(tab.dataset.route));
});

function readProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && stored.learned && stored.unlocked) {
      stored.unlocked[allWords[0].id] = true;
      return stored;
    }
  } catch (error) {
    console.warn("进度读取失败，已重新开始", error);
  }
  const initial = {
    learned: {},
    unlocked: { [allWords[0].id]: true },
    lastWordId: allWords[0].id,
    updatedAt: Date.now()
  };
  saveProgress(initial);
  return initial;
}

function saveProgress(progress) {
  const next = { ...progress, updatedAt: Date.now() };
  localStorage.setItem(storageKey, JSON.stringify(next));
  return next;
}

function isLearned(id, progress = readProgress()) {
  return Boolean(progress.learned[id]);
}

function isUnlocked(id, progress = readProgress()) {
  return Boolean(progress.unlocked[id]);
}

function getWord(id) {
  return wordById.get(id) || allWords[0];
}

function getNextWord(id) {
  const index = allWords.findIndex((item) => item.id === id);
  return allWords[index + 1] || null;
}

function getCurrentWord(progress = readProgress()) {
  return allWords.find((item) => isUnlocked(item.id, progress) && !isLearned(item.id, progress)) || getWord(progress.lastWordId);
}

function completeWord(id) {
  const progress = readProgress();
  const nextWord = getNextWord(id);
  progress.learned[id] = { completedAt: Date.now() };
  progress.lastWordId = nextWord ? nextWord.id : id;
  if (nextWord) {
    progress.unlocked[nextWord.id] = true;
  }
  saveProgress(progress);
}

function resetProgress() {
  localStorage.removeItem(storageKey);
  localStorage.removeItem(pinyinStarsKey);
  pinyinStars = 0;
  readProgress();
}

function readPinyinStars() {
  const value = Number(localStorage.getItem(pinyinStarsKey));
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function addPinyinStars(count) {
  pinyinStars += count;
  localStorage.setItem(pinyinStarsKey, String(pinyinStars));
}

function getStats(progress = readProgress()) {
  const learnedCount = allWords.filter((item) => isLearned(item.id, progress)).length;
  return {
    learnedCount,
    total: allWords.length,
    percent: Math.round((learnedCount / allWords.length) * 100),
    islands: islands.map((island) => {
      const learned = island.words.filter((item) => isLearned(item.id, progress)).length;
      return {
        ...island,
        learned,
        total: island.words.length,
        percent: Math.round((learned / island.words.length) * 100)
      };
    })
  };
}

function navigate(nextRoute, wordId) {
  route = nextRoute;
  if (wordId) {
    routeWordId = wordId;
    currentStrokeIndex = 0;
  }
  currentStep = nextRoute === "learn" ? currentStep : "animation";
  if (nextRoute !== "learn") {
    currentStrokeIndex = 0;
  }
  selectedChoice = "";
  choiceResult = "";
  render();
}

function render() {
  clearAnimation();
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.route === route);
  });

  if (route === "home") renderHome();
  if (route === "map") renderMap();
  if (route === "pinyin") renderPinyin();
  if (route === "match") renderMatchGame();
  if (route === "learn") renderLearn();
  if (route === "collection") renderCollection();
  if (route === "parent") renderParent();
}

function renderHome() {
  const progress = readProgress();
  const stats = getStats(progress);
  const currentWord = getCurrentWord(progress);

  view.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <h2 class="hero-title">从自然图画里，认出第一个汉字。</h2>
        <p class="hero-subtitle">太阳、月亮、大山和小树会慢慢变成汉字，每天玩 5 到 8 分钟就够了。</p>
      </div>
      <div class="hero-sun" aria-label="日字">日</div>
    </section>

    <section class="card continue-card">
      <div>
        <span class="label">今日继续</span>
        <span class="big-word">${currentWord.char}</span>
        <p class="word-meta">${currentWord.pinyin} · ${currentWord.name}</p>
      </div>
      <div class="progress-ring" style="--value: ${stats.percent}%;">
        <span>${stats.percent}%</span>
      </div>
    </section>

    <button class="primary-button wide" data-action="start">开始闯关</button>

    <div class="quick-grid">
      <button class="secondary-button" data-route-jump="map">闯关地图</button>
      <button class="secondary-button" data-route-jump="pinyin">拼音学习</button>
      <button class="secondary-button" data-route-jump="match">汉字消消乐</button>
      <button class="secondary-button" data-route-jump="collection">字宝宝图鉴</button>
      <button class="secondary-button" data-route-jump="parent">家长进度</button>
    </div>

    <section class="card daily-card">
      <div class="daily-top">
        <div>
          <span class="label">今日 8 分钟路线</span>
          <strong>先学 1 个字，再练 1 次拼音，最后玩 1 局消消乐。</strong>
        </div>
        <span class="daily-star">★ ${pinyinStars}</span>
      </div>
      <div class="daily-steps">
        <button class="daily-step" data-action="start" type="button">
          <span>1</span>
          <strong>学字</strong>
          <small>${currentWord.char} · ${currentWord.name}</small>
        </button>
        <button class="daily-step" data-route-jump="pinyin" type="button">
          <span>2</span>
          <strong>拼音</strong>
          <small>小火车和声调</small>
        </button>
        <button class="daily-step" data-route-jump="match" type="button">
          <span>3</span>
          <strong>游戏</strong>
          <small>配对消除</small>
        </button>
      </div>
    </section>

    <span class="section-title">十座小岛</span>
    <div class="island-list">
      ${stats.islands.map((island) => islandRow(island)).join("")}
    </div>
  `;

  view.querySelectorAll('[data-action="start"]').forEach((button) => {
    button.addEventListener("click", () => {
      currentStep = "animation";
      navigate("learn", currentWord.id);
    });
  });
  bindRouteButtons();
}

function islandRow(island) {
  return `
    <div class="island-row">
      <span class="island-dot" style="background: ${island.color};"></span>
      <div class="island-info">
        <span class="island-title">${island.title}</span>
        <span class="island-subtitle">${island.learned} / ${island.total} 个字已收集</span>
      </div>
      <span class="island-percent">${island.percent}%</span>
    </div>
  `;
}

function renderMap() {
  const progress = readProgress();
  view.innerHTML = `
    <h2 class="page-title">闯关地图</h2>
    <p class="page-subtitle">一座岛一组自然汉字，收集完就点亮小岛。</p>
    ${islands
      .map((island) => {
        const learned = island.words.filter((item) => isLearned(item.id, progress)).length;
        return `
          <section class="card island-card">
            <div class="island-top">
              <div>
                <span class="island-name">${island.title}</span>
                <span class="island-copy">${island.subtitle}</span>
              </div>
              <span class="island-badge" style="background: ${island.color};">${learned}/${island.words.length}</span>
            </div>
            <div class="path">
              ${island.words
                .map((item) => {
                  const fullWord = getWord(item.id);
                  const unlocked = isUnlocked(item.id, progress);
                  const learnedState = isLearned(item.id, progress);
                  return `
                    <button
                      class="word-node ${unlocked ? "unlocked" : ""} ${learnedState ? "learned" : ""}"
                      data-word-id="${fullWord.id}"
                      aria-label="${unlocked ? fullWord.char : "未解锁"}"
                    >${unlocked ? fullWord.char : "锁"}</button>
                  `;
                })
                .join("")}
            </div>
          </section>
        `;
      })
      .join("")}
  `;

  view.querySelectorAll("[data-word-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.wordId;
      if (!isUnlocked(id)) {
        toast("先完成前面的字");
        return;
      }
      currentStep = "animation";
      navigate("learn", id);
    });
  });
}

function renderPinyin() {
  const group = pinyinGroups.find((item) => item.id === selectedPinyinGroup) || pinyinGroups[0];

  view.innerHTML = `
    <section class="pinyin-hero card">
      <div>
        <span class="label">拼音学习</span>
        <h2 class="page-title">声音小火车出发</h2>
        <p class="page-subtitle">跟着任务听一听、看口型、读一读，把拼音变成会说会拼的声音。</p>
      </div>
      <div class="pinyin-badge">ā</div>
    </section>

    <section class="pinyin-adventure card">
      <div class="adventure-copy">
        <span>今日玩法</span>
        <strong>先完成一个声音任务，再去点卡片练读音。</strong>
      </div>
      <div class="star-pocket" aria-label="拼音星星">
        <strong>${pinyinStars}</strong>
        <span>颗星星</span>
      </div>
      <div class="mission-list">
        ${pinyinMissions
          .map(
            (mission) => `
              <button class="mission-card" data-mission-group="${mission.groupId}" type="button">
                <strong>${mission.title}</strong>
                <span>${mission.text}</span>
              </button>
            `
          )
          .join("")}
      </div>
    </section>

    ${renderPinyinPlayground()}

    <span class="section-title">学习方法</span>
    <section class="method-grid">
      ${pinyinMethods
        .map(
          (method) => `
            <article class="method-card">
              <strong>${method.title}</strong>
              <p>${method.text}</p>
            </article>
          `
        )
        .join("")}
    </section>

    <span class="section-title">拼音小课堂</span>
    <section class="pinyin-tabs" aria-label="拼音分类">
      ${pinyinGroups
        .map(
          (item) => `
            <button
              class="pinyin-tab ${item.id === group.id ? "active" : ""}"
              data-pinyin-group="${item.id}"
              type="button"
            >
              ${item.title}
            </button>
          `
        )
        .join("")}
    </section>

    <section class="pinyin-panel card">
      <div class="pinyin-panel-top">
        <div>
          <h3>${group.title}</h3>
          <p>${group.subtitle}</p>
        </div>
        <button class="secondary-button" data-action="pinyin-demo" type="button">听示范</button>
      </div>

      ${renderPronunciationGuide(group.id)}

      <div class="pinyin-grid">
        ${group.items
          .map(
            (item, index) => `
              <button class="pinyin-card" data-pinyin-index="${index}" type="button">
                ${renderPinyinVisual(item, group.id)}
                <span class="pinyin-label">${item.label}</span>
                <span class="pinyin-sound">${item.sound} · ${item.sample}</span>
                <small>${item.tip}</small>
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;

  view.querySelectorAll("[data-pinyin-group]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedPinyinGroup = button.dataset.pinyinGroup;
      renderPinyin();
    });
  });

  view.querySelectorAll("[data-mission-group]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedPinyinGroup = button.dataset.missionGroup;
      const mission = pinyinMissions.find((item) => item.groupId === selectedPinyinGroup);
      if (mission) {
        speakText(mission.chant);
      }
      renderPinyin();
    });
  });

  view.querySelectorAll("[data-pinyin-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = group.items[Number(button.dataset.pinyinIndex)];
      speakPinyinItem(item);
    });
  });

  view.querySelector("[data-action='pinyin-demo']").addEventListener("click", () => {
    const demo = group.items.slice(0, 4).map((item) => `${item.sound}，${item.sample}`).join("。");
    speakText(demo);
  });

  bindPinyinPlayground();
}

function renderPinyinPlayground() {
  const train = pinyinTrainCombos[pinyinTrainIndex];
  const challenge = toneChallenges[toneChallengeIndex];

  return `
    <span class="section-title">拼音乐园</span>
    <section class="pinyin-playground">
      <article class="play-card train-game">
        <div class="play-card-head">
          <div>
            <span>玩法 1</span>
            <strong>拼音小火车</strong>
          </div>
          <button class="secondary-button" data-action="drive-train" type="button">开车读</button>
        </div>
        <div class="train-line" aria-label="拼音小火车">
          <span class="train-car engine">${train.initial}</span>
          <span class="train-plus">+</span>
          <span class="train-car carriage">${train.final}</span>
          <span class="train-equal">=</span>
          <span class="train-car result">${train.syllable}</span>
          <span class="train-sample">${train.sample}</span>
        </div>
        <div class="train-picker">
          ${pinyinTrainCombos
            .map(
              (combo, index) => `
                <button class="${index === pinyinTrainIndex ? "active" : ""}" data-train-index="${index}" type="button">
                  ${combo.initial}+${combo.final}
                </button>
              `
            )
            .join("")}
        </div>
      </article>

      <article class="play-card tone-game">
        <div class="play-card-head">
          <div>
            <span>玩法 2</span>
            <strong>声调过山车</strong>
          </div>
          <button class="secondary-button" data-action="hear-tone" type="button">听声音</button>
        </div>
        <div class="tone-question">
          <span class="tone-big">${challenge.sound}</span>
          <span class="tone-word">${challenge.sample}</span>
          <small>${toneGameMessage}</small>
        </div>
        <div class="tone-track-grid">
          ${toneTracks
            .map(
              (track) => `
                <button class="tone-track" data-tone-choice="${track.tone}" type="button">
                  ${renderVisualMark(track.visual)}
                  <strong>${track.label}</strong>
                  <span>${track.text}</span>
                </button>
              `
            )
            .join("")}
        </div>
      </article>

      <article class="play-card chant-game">
        <div class="play-card-head">
          <div>
            <span>玩法 3</span>
            <strong>拍手儿歌</strong>
          </div>
        </div>
        <div class="chant-list">
          ${pinyinChants
            .map(
              (chant, index) => `
                <button class="chant-card" data-chant-index="${index}" type="button">
                  <strong>${chant.title}</strong>
                  <span>${chant.text}</span>
                </button>
              `
            )
            .join("")}
        </div>
      </article>
    </section>
  `;
}

function bindPinyinPlayground() {
  view.querySelectorAll("[data-train-index]").forEach((button) => {
    button.addEventListener("click", () => {
      pinyinTrainIndex = Number(button.dataset.trainIndex);
      const train = pinyinTrainCombos[pinyinTrainIndex];
      speakText(train.chant);
      renderPinyin();
    });
  });

  const driveTrain = view.querySelector("[data-action='drive-train']");
  if (driveTrain) {
    driveTrain.addEventListener("click", () => {
      const train = pinyinTrainCombos[pinyinTrainIndex];
      addPinyinStars(1);
      speakText(`小火车出发。${train.chant}`);
      renderPinyin();
    });
  }

  const hearTone = view.querySelector("[data-action='hear-tone']");
  if (hearTone) {
    hearTone.addEventListener("click", () => {
      const challenge = toneChallenges[toneChallengeIndex];
      speakText(`${challenge.sound}，${challenge.sample}`);
    });
  }

  view.querySelectorAll("[data-tone-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      chooseToneTrack(Number(button.dataset.toneChoice));
    });
  });

  view.querySelectorAll("[data-chant-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const chant = pinyinChants[Number(button.dataset.chantIndex)];
      addPinyinStars(1);
      speakText(chant.speak);
      renderPinyin();
    });
  });
}

function chooseToneTrack(tone) {
  const challenge = toneChallenges[toneChallengeIndex];
  if (tone === challenge.tone) {
    addPinyinStars(2);
    toneGameMessage = `选对了！${challenge.sound} 是${toneTracks[tone - 1].label}，${challenge.hint}。`;
    speakText(`选对了。${challenge.sound}，${challenge.sample}`);
    renderPinyin();
    window.setTimeout(() => {
      toneChallengeIndex = (toneChallengeIndex + 1) % toneChallenges.length;
      toneGameMessage = "听一听，帮声音选一条声调轨道。";
      if (route === "pinyin") {
        renderPinyin();
      }
    }, 900);
    return;
  }

  toneGameMessage = "差一点，再看声调帽子的方向试试。";
  speakText("差一点，再试一次。");
  renderPinyin();
}

function renderPronunciationGuide(groupId) {
  const guides = pronunciationGuides[groupId] || pronunciationGuides.initials;
  return `
    <section class="pronunciation-guide" aria-label="发音图示">
      <div class="guide-title">
        <span>看图发音</span>
        <small>先看嘴巴和舌头，再点卡片跟读。</small>
      </div>
      <div class="guide-grid">
        ${guides
          .map(
            (guide) => `
              <article class="guide-card">
                ${renderVisualMark(guide.visual)}
                <div>
                  <strong>${guide.title}</strong>
                  <p>${guide.text}</p>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderPinyinVisual(item, groupId) {
  return renderVisualMark(getPinyinVisual(item, groupId));
}

function renderVisualMark(visual) {
  const meta = getVisualMeta(visual);
  return `
    <span class="sound-visual ${visual}" aria-hidden="true" style="--visual-main: ${meta.color}; --visual-soft: ${meta.soft};">
      <span class="face-dot left"></span>
      <span class="face-dot right"></span>
      <span class="visual-label">${meta.label}</span>
      <span class="mouth-line"></span>
      <span class="tongue-line"></span>
      <span class="tone-line"></span>
      <span class="train-dot"></span>
    </span>
  `;
}

function getVisualMeta(visual) {
  const map = {
    open: { label: "张大嘴", color: "#ff7a59", soft: "#ffe0d5" },
    round: { label: "圆圆嘴", color: "#6c9cff", soft: "#dce9ff" },
    smile: { label: "微笑嘴", color: "#ffcf4d", soft: "#fff3bd" },
    flat: { label: "扁扁嘴", color: "#b47cff", soft: "#eadcff" },
    lips: { label: "闭唇", color: "#ff7aac", soft: "#ffe1ee" },
    teeth: { label: "牙唇", color: "#2fc7b5", soft: "#d7faf4" },
    tongue: { label: "舌尖", color: "#ff9f43", soft: "#ffe8c9" },
    curl: { label: "卷舌", color: "#ff6f91", soft: "#ffe1e9" },
    throat: { label: "后喉", color: "#7bd66f", soft: "#e1f8dc" },
    nasal: { label: "鼻音", color: "#5dc7ff", soft: "#d9f2ff" },
    tone1: { label: "一声", color: "#ffcf4d", soft: "#fff3bd" },
    tone2: { label: "二声", color: "#82cfa8", soft: "#e3f7ed" },
    tone3: { label: "三声", color: "#b47cff", soft: "#eadcff" },
    tone4: { label: "四声", color: "#ff7a59", soft: "#ffe0d5" },
    train: { label: "拼读", color: "#6c9cff", soft: "#dce9ff" }
  };
  return map[visual] || map.open;
}

function getPinyinVisual(item, groupId) {
  const label = item.label.toLowerCase();
  const sound = item.sound;

  if (groupId === "tones") {
    if (sound.includes("ā") || sound.includes("ē") || sound.includes("ī") || sound.includes("ō") || sound.includes("ū")) return "tone1";
    if (sound.includes("á") || sound.includes("é") || sound.includes("í") || sound.includes("ó") || sound.includes("ú")) return "tone2";
    if (sound.includes("ǎ") || sound.includes("ě") || sound.includes("ǐ") || sound.includes("ǒ") || sound.includes("ǔ")) return "tone3";
    return "tone4";
  }

  if (groupId === "spelling") return "train";
  if (/^(b|p|m)/.test(label)) return "lips";
  if (label.startsWith("f")) return "teeth";
  if (/^(zh|ch|sh|r)/.test(label)) return "curl";
  if (/^(d|t|n|l|z|c|s)/.test(label)) return "tongue";
  if (/^(g|k|h)/.test(label)) return "throat";
  if (label.includes("ü") || label.includes("u") || label.includes("o")) return "round";
  if (label.includes("i")) return "smile";
  if (label.includes("ang") || label.includes("eng") || label.includes("ing") || label.includes("ong") || label.endsWith("n")) return "nasal";
  if (label.includes("e")) return "flat";
  return "open";
}

function renderMatchGame() {
  if (!matchDeck.length) {
    startMatchGame();
  }

  const totalPairs = matchDeck.length / 2;
  const matchedPairs = matchDeck.filter((card) => card.matched && card.type === "char").length;
  const done = matchedPairs === totalPairs;

  view.innerHTML = `
    <section class="match-hero card">
      <div>
        <span class="label">汉字消消乐</span>
        <h2 class="page-title">找字宝宝朋友</h2>
        <p class="page-subtitle">把“大汉字”和对应的“拼音词语”配成一对，配对正确就消掉。</p>
      </div>
      <div class="match-score">
        <strong>${matchedPairs}/${totalPairs}</strong>
        <span>已消除</span>
      </div>
    </section>

    <section class="match-status">
      <div>
        <span class="match-message">${done ? "太棒了，全部消掉啦！" : matchMessage}</span>
        <span class="match-moves">已点 ${matchMoves} 步</span>
      </div>
      <button class="secondary-button" data-action="new-match">换一局</button>
    </section>

    <section class="match-board" aria-label="汉字消消乐牌局">
      ${matchDeck
        .map((card) => {
          const selected = matchSelected.includes(card.cardId);
          return `
            <button
              class="match-card ${card.type} ${selected ? "selected" : ""} ${card.matched ? "matched" : ""}"
              data-card-id="${card.cardId}"
              type="button"
              aria-label="${card.type === "char" ? card.char : `${card.pinyin} ${card.name}`}"
            >
              ${
                card.matched
                  ? `<span class="match-check">✓</span>`
                  : card.type === "char"
                    ? `<span class="match-char">${card.char}</span>`
                    : `<span class="match-pinyin">${card.pinyin}</span><span class="match-word">${card.name}</span>`
              }
            </button>
          `;
        })
        .join("")}
    </section>

    <section class="match-help">
      <span>小提示</span>
      <p>先点一个大汉字，再找它的拼音和词语。比如 “日” 要找 “rì · 太阳”。</p>
    </section>
  `;

  view.querySelector("[data-action='new-match']").addEventListener("click", () => {
    startMatchGame();
    renderMatchGame();
  });

  view.querySelectorAll("[data-card-id]").forEach((button) => {
    button.addEventListener("click", () => chooseMatchCard(button.dataset.cardId));
  });
}

function startMatchGame() {
  const words = pickMatchWords();
  matchDeck = shuffle(
    words.flatMap((item) => [
      {
        cardId: `${item.id}-char`,
        wordId: item.id,
        type: "char",
        char: item.char,
        pinyin: item.pinyin,
        name: item.name,
        matched: false
      },
      {
        cardId: `${item.id}-clue`,
        wordId: item.id,
        type: "clue",
        char: item.char,
        pinyin: item.pinyin,
        name: item.name,
        matched: false
      }
    ])
  );
  matchSelected = [];
  matchMoves = 0;
  matchMessage = "点一个汉字，再点它的拼音词语。";
}

function pickMatchWords() {
  const stats = getStats();
  const poolSize = Math.max(20, Math.min(allWords.length, Math.ceil((stats.learnedCount + 8) / 10) * 10));
  return shuffle(allWords.slice(0, poolSize)).slice(0, 8);
}

function chooseMatchCard(cardId) {
  const card = matchDeck.find((item) => item.cardId === cardId);
  if (!card || card.matched || matchSelected.includes(cardId) || matchSelected.length >= 2) {
    return;
  }

  matchSelected = [...matchSelected, cardId];

  if (matchSelected.length === 1) {
    matchMessage = card.type === "char" ? "现在找它的拼音词语。" : "现在找对应的大汉字。";
    renderMatchGame();
    return;
  }

  matchMoves += 1;
  const [firstId, secondId] = matchSelected;
  const first = matchDeck.find((item) => item.cardId === firstId);
  const second = matchDeck.find((item) => item.cardId === secondId);
  const matched = first && second && first.wordId === second.wordId && first.type !== second.type;

  if (matched) {
    matchDeck = matchDeck.map((item) =>
      item.wordId === first.wordId ? { ...item, matched: true } : item
    );
    const word = getWord(first.wordId);
    matchSelected = [];
    matchMessage = `配对成功：${word.char} · ${word.pinyin} · ${word.name}`;
    speakText(`${word.char}，${word.pinyin}，${word.name}`);
    renderMatchGame();
    return;
  }

  matchMessage = "不是一对，再试一次。";
  renderMatchGame();
  window.setTimeout(() => {
    matchSelected = [];
    matchMessage = "点一个汉字，再点它的拼音词语。";
    if (route === "match") {
      renderMatchGame();
    }
  }, 700);
}

function shuffle(items) {
  const list = [...items];
  for (let index = list.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [list[index], list[swapIndex]] = [list[swapIndex], list[index]];
  }
  return list;
}

function renderLearn() {
  const currentWord = getWord(routeWordId);
  const learned = isLearned(currentWord.id);
  const nextWord = getNextWord(currentWord.id);
  view.innerHTML = `
    <section class="learn-head">
      <div>
        <span class="current-island">${currentWord.islandTitle}</span>
        <span class="char-title">${currentWord.char}</span>
      </div>
      <span class="word-pill" style="background: ${currentWord.islandColor};">${currentWord.pinyin}</span>
    </section>

    <div class="steps">
      ${steps
        .map(
          (step) => `
            <button class="step ${currentStep === step.id ? "active" : ""}" data-step="${step.id}">
              ${step.title}
            </button>
          `
        )
        .join("")}
    </div>

    <section class="card learn-card" id="learnContent">
      ${renderLearnStep(currentWord, learned, nextWord)}
    </section>
  `;

  view.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => {
      currentStep = button.dataset.step;
      if (currentStep === "trace") {
        currentStrokeIndex = 0;
      }
      selectedChoice = "";
      choiceResult = "";
      renderLearn();
    });
  });

  bindLearnStep(currentWord, learned, nextWord);
}

function renderLearnStep(currentWord, learned, nextWord) {
  if (currentStep === "animation") {
    return `
      <canvas class="hanzi-canvas" id="hanziCanvas" width="640" height="480" aria-label="字变画动画"></canvas>
      <p class="hint">${currentWord.hint}</p>
      <div class="action-row">
        <button class="secondary-button" data-action="replay">再看一次</button>
        <button class="primary-button" data-action="next-step">下一步</button>
      </div>
    `;
  }

  if (currentStep === "listen") {
    return `
      <span class="listen-big">${currentWord.char}</span>
      <p class="pinyin">${currentWord.pinyin}</p>
      <p class="word-name">${currentWord.name}</p>
      <button class="primary-button wide" data-action="speak">听读音</button>
      <p class="hint">读一读：${currentWord.char}，${currentWord.name}</p>
      <button class="secondary-button wide" data-action="next-step">我会读了</button>
    `;
  }

  if (currentStep === "find") {
    const choices = buildChoices(currentWord);
    return `
      <p class="game-title">找到 “${currentWord.char}”</p>
      <div class="choice-grid">
        ${choices
          .map(
            (item) => `
              <button class="choice ${selectedChoice === item.id ? "selected" : ""}" data-choice-id="${item.id}">
                ${item.char}
              </button>
            `
          )
          .join("")}
      </div>
      <p class="feedback">${choiceResult}</p>
    `;
  }

  if (currentStep === "trace") {
    const strokeOrder = getStrokeOrder(currentWord);
    currentStrokeIndex = Math.min(currentStrokeIndex, strokeOrder.length - 1);
    return `
      <p class="game-title">用手指描一描</p>
      <div class="stroke-guide">
        <div class="stroke-current">
          <span data-stroke-current>第 ${currentStrokeIndex + 1} 笔</span>
          <strong data-stroke-name>${strokeOrder[currentStrokeIndex]}</strong>
          <small data-stroke-total>共 ${strokeOrder.length} 笔</small>
        </div>
        <div class="stroke-pills" aria-label="汉字笔顺">
          ${strokeOrder
            .map(
              (stroke, index) => `
                <button
                  class="stroke-pill ${index === currentStrokeIndex ? "active" : ""} ${index < currentStrokeIndex ? "done" : ""}"
                  data-stroke-index="${index}"
                  type="button"
                >
                  <span>${index + 1}</span>${stroke}
                </button>
              `
            )
            .join("")}
        </div>
        <p class="stroke-tip">按顺序写：先看第几笔，再照着灰色大字描。</p>
      </div>
      <div class="trace-board">
        <span class="trace-grid" aria-hidden="true"></span>
        <span class="trace-shadow">${currentWord.char}</span>
        <canvas class="trace-canvas" id="traceCanvas" width="640" height="640" aria-label="描字区域"></canvas>
      </div>
      <div class="stroke-controls">
        <button class="secondary-button" data-action="prev-stroke" type="button">上一笔</button>
        <button class="secondary-button" data-action="next-stroke" type="button">下一笔</button>
      </div>
      <div class="action-row">
        <button class="secondary-button" data-action="clear-trace">擦掉重描</button>
        <button class="primary-button" data-action="next-step">描好了</button>
      </div>
    `;
  }

  return `
    <span class="scene-char">${currentWord.char}</span>
    <p class="sentence">${currentWord.sentence}</p>
    <p class="sentence-pinyin">${getSentenceReading(currentWord)}</p>
    <p class="hint">把这个字放进生活里，就真的认识它了。</p>
    <button class="secondary-button wide" data-action="speak-sentence">听句子读音</button>
    ${
      learned
        ? `<button class="secondary-button wide" data-action="next-word">${nextWord ? "下一个字" : "查看图鉴"}</button>`
        : `<button class="primary-button wide" data-action="finish">收集字宝宝</button>`
    }
    <button class="ghost-button wide" data-route-jump="map">回地图</button>
  `;
}

function bindLearnStep(currentWord, learned, nextWord) {
  bindRouteButtons();
  view.querySelectorAll("[data-action='next-step']").forEach((button) => {
    button.addEventListener("click", nextStep);
  });

  const replay = view.querySelector("[data-action='replay']");
  if (replay) replay.addEventListener("click", () => startWordAnimation(currentWord));

  const speak = view.querySelector("[data-action='speak']");
  if (speak) speak.addEventListener("click", () => speakWord(currentWord));

  const speakSentenceButton = view.querySelector("[data-action='speak-sentence']");
  if (speakSentenceButton) {
    speakSentenceButton.addEventListener("click", () => speakSentence(currentWord));
  }

  view.querySelectorAll("[data-choice-id]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedChoice = button.dataset.choiceId;
      const correct = selectedChoice === currentWord.id;
      choiceResult = correct ? "答对了" : "再找找";
      renderLearn();
      if (correct) {
        window.setTimeout(nextStep, 600);
      }
    });
  });

  const traceCanvas = view.querySelector("#traceCanvas");
  if (traceCanvas) {
    setupTraceCanvas(traceCanvas);
    bindStrokeGuide(getStrokeOrder(currentWord));
  }

  const clearTrace = view.querySelector("[data-action='clear-trace']");
  if (clearTrace) {
    clearTrace.addEventListener("click", () => {
      if (traceCanvas) clearCanvas(traceCanvas);
      currentStrokeIndex = 0;
      updateStrokeGuide(getStrokeOrder(currentWord));
    });
  }

  const finish = view.querySelector("[data-action='finish']");
  if (finish) {
    finish.addEventListener("click", () => {
      completeWord(currentWord.id);
      toast("字宝宝收集成功");
      renderLearn();
    });
  }

  const nextButton = view.querySelector("[data-action='next-word']");
  if (nextButton) {
    nextButton.addEventListener("click", () => {
      if (nextWord) {
        currentStep = "animation";
        navigate("learn", nextWord.id);
      } else {
        navigate("collection");
      }
    });
  }

  const hanziCanvas = view.querySelector("#hanziCanvas");
  if (hanziCanvas) startWordAnimation(currentWord);
}

function nextStep() {
  const index = steps.findIndex((step) => step.id === currentStep);
  const next = steps[index + 1];
  if (!next) return;
  currentStep = next.id;
  if (currentStep === "trace") {
    currentStrokeIndex = 0;
  }
  selectedChoice = "";
  choiceResult = "";
  renderLearn();
}

function renderCollection() {
  const progress = readProgress();
  const stats = getStats(progress);
  view.innerHTML = `
    <h2 class="page-title">字宝宝图鉴</h2>
    <p class="page-subtitle">已经收集 ${stats.learnedCount} / ${stats.total} 个汉字。</p>
    ${islands
      .map(
        (island) => `
          <section class="card island-card">
            <div class="island-top">
              <span class="island-name">${island.title}</span>
              <span class="island-dot" style="background: ${island.color};"></span>
            </div>
            <div class="word-grid">
              ${island.words
                .map((item) => {
                  const fullWord = getWord(item.id);
                  const unlocked = isUnlocked(fullWord.id, progress);
                  const learned = isLearned(fullWord.id, progress);
                  return `
                    <button class="word-card ${unlocked ? "unlocked" : ""} ${learned ? "learned" : ""}" data-word-id="${fullWord.id}">
                      <span class="word-card-char">${unlocked ? fullWord.char : "?"}</span>
                      <span class="word-card-name">${unlocked ? fullWord.name : "未解锁"}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </section>
        `
      )
      .join("")}
  `;

  view.querySelectorAll("[data-word-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.wordId;
      if (!isUnlocked(id)) {
        toast("还没有解锁");
        return;
      }
      currentStep = "animation";
      navigate("learn", id);
    });
  });
}

function renderParent() {
  const progress = readProgress();
  const stats = getStats(progress);
  const currentWord = getCurrentWord(progress);
  view.innerHTML = `
    <h2 class="page-title">家长进度</h2>
    <p class="page-subtitle">网页版原型先记录在当前浏览器，后续可以接入账号和云端同步。</p>

    <section class="card stat-card">
      <span class="stat-number">${stats.learnedCount}</span>
      <p class="word-meta">已学汉字 / 共 ${stats.total} 个</p>
      <div class="bar">
        <div class="bar-inner" style="width: ${stats.percent}%;"></div>
      </div>
      <p class="current">下一关：${currentWord.char} · ${currentWord.name}</p>
    </section>

    <section class="practice-summary">
      <article class="summary-card">
        <span>拼音星星</span>
        <strong>${pinyinStars}</strong>
        <p>来自小火车、儿歌和声调练习。</p>
      </article>
      <article class="summary-card">
        <span>建议节奏</span>
        <strong>8 分钟</strong>
        <p>1 个汉字 + 1 次拼音 + 1 局游戏。</p>
      </article>
    </section>

    <span class="section-title">小岛进度</span>
    ${stats.islands
      .map(
        (island) => `
          <section class="island-progress">
            <div class="row-top">
              <span class="row-title">${island.title}</span>
              <span class="row-count">${island.learned}/${island.total}</span>
            </div>
            <div class="mini-bar">
              <div class="mini-inner" style="width: ${island.percent}%; background: ${island.color};"></div>
            </div>
          </section>
        `
      )
      .join("")}

    <button class="secondary-button wide" data-action="reset">重置试玩进度</button>
  `;

  view.querySelector("[data-action='reset']").addEventListener("click", () => {
    const confirmed = window.confirm("确定要清空当前浏览器里的学习进度吗？");
    if (confirmed) {
      resetProgress();
      toast("已重置");
      renderParent();
    }
  });
}

function bindRouteButtons() {
  view.querySelectorAll("[data-route-jump]").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.routeJump));
  });
}

function buildChoices(currentWord) {
  const sameIsland = allWords.filter((item) => item.islandId === currentWord.islandId && item.id !== currentWord.id);
  const others = allWords.filter((item) => item.islandId !== currentWord.islandId);
  return [currentWord, ...sameIsland, ...others]
    .slice(0, 4)
    .sort((a, b) => a.char.localeCompare(b.char, "zh-Hans-CN"));
}

function getStrokeOrder(currentWord) {
  return currentWord.strokes || strokeOrders[currentWord.id] || ["照灰字描"];
}

function getSentenceReading(currentWord) {
  return currentWord.reading || sentenceReadings[currentWord.id] || "";
}

function bindStrokeGuide(strokeOrder) {
  view.querySelectorAll("[data-stroke-index]").forEach((button) => {
    button.addEventListener("click", () => {
      currentStrokeIndex = Number(button.dataset.strokeIndex);
      updateStrokeGuide(strokeOrder);
    });
  });

  const previous = view.querySelector("[data-action='prev-stroke']");
  if (previous) {
    previous.addEventListener("click", () => {
      currentStrokeIndex = Math.max(0, currentStrokeIndex - 1);
      updateStrokeGuide(strokeOrder);
    });
  }

  const next = view.querySelector("[data-action='next-stroke']");
  if (next) {
    next.addEventListener("click", () => {
      currentStrokeIndex = Math.min(strokeOrder.length - 1, currentStrokeIndex + 1);
      updateStrokeGuide(strokeOrder);
    });
  }

  updateStrokeGuide(strokeOrder);
}

function updateStrokeGuide(strokeOrder) {
  const current = view.querySelector("[data-stroke-current]");
  const name = view.querySelector("[data-stroke-name]");
  const total = view.querySelector("[data-stroke-total]");
  const previous = view.querySelector("[data-action='prev-stroke']");
  const next = view.querySelector("[data-action='next-stroke']");

  if (!current || !name || !total) return;

  current.textContent = `第 ${currentStrokeIndex + 1} 笔`;
  name.textContent = strokeOrder[currentStrokeIndex];
  total.textContent = `共 ${strokeOrder.length} 笔`;

  view.querySelectorAll("[data-stroke-index]").forEach((button) => {
    const index = Number(button.dataset.strokeIndex);
    button.classList.toggle("active", index === currentStrokeIndex);
    button.classList.toggle("done", index < currentStrokeIndex);
  });

  if (previous) previous.disabled = currentStrokeIndex === 0;
  if (next) next.disabled = currentStrokeIndex === strokeOrder.length - 1;
}

function speakWord(currentWord) {
  speakText(`${currentWord.char}，${currentWord.pinyin}，${currentWord.name}`);
}

function speakPinyinItem(item) {
  speakText(`${item.sound}，${item.sample}`);
}

function speakSentence(currentWord) {
  speakText(currentWord.sentence);
}

function speakText(text) {
  if (!soundEnabled) {
    toast("声音已关闭");
    return;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = 0.78;
    window.speechSynthesis.speak(utterance);
  } else {
    toast(text);
  }
}

function toast(message) {
  const node = document.createElement("div");
  node.textContent = message;
  node.style.cssText = `
    position: fixed;
    left: 50%;
    bottom: 86px;
    z-index: 20;
    transform: translateX(-50%);
    padding: 12px 18px;
    border-radius: 999px;
    background: rgba(36, 62, 53, 0.9);
    color: #fff;
    font-weight: 900;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
  `;
  document.body.appendChild(node);
  window.setTimeout(() => node.remove(), 1500);
}

function startWordAnimation(currentWord) {
  clearAnimation();
  const canvas = document.querySelector("#hanziCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let phase = 0;
  drawAnimationFrame(ctx, currentWord, phase);
  animationTimer = window.setInterval(() => {
    phase = (phase + 1) % 3;
    drawAnimationFrame(ctx, currentWord, phase);
  }, 1100);
}

function clearAnimation() {
  if (animationTimer) {
    window.clearInterval(animationTimer);
    animationTimer = null;
  }
}

function drawAnimationFrame(ctx, currentWord, phase) {
  ctx.clearRect(0, 0, 640, 480);
  drawSoftBackground(ctx);

  if (phase === 0) {
    drawPicture(ctx, currentWord.picture, false);
    drawCaption(ctx, "先看图");
  }
  if (phase === 1) {
    drawPicture(ctx, currentWord.picture, true);
    drawBigChar(ctx, currentWord.char, "#8b6f38", 0.24);
    drawCaption(ctx, "图里藏着字");
  }
  if (phase === 2) {
    drawBigChar(ctx, currentWord.char, "#24473c", 1);
    drawCaption(ctx, "变成汉字");
  }
}

function drawSoftBackground(ctx) {
  ctx.fillStyle = "#fffaf0";
  ctx.fillRect(0, 0, 640, 480);
  ctx.fillStyle = "#e8f5df";
  circle(ctx, 120, 84, 76, true);
  ctx.fillStyle = "#f5e8bd";
  circle(ctx, 536, 76, 56, true);
}

function drawCaption(ctx, text) {
  ctx.fillStyle = "#6a7d72";
  ctx.font = "700 34px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 320, 438);
}

function drawBigChar(ctx, char, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.font = "900 260px 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(char, 320, 252);
  ctx.restore();
}

function drawPicture(ctx, type, muted) {
  const main = muted ? "#b79b67" : "#f2a93b";
  const green = muted ? "#91aa85" : "#69b77a";
  const blue = muted ? "#8aa9bd" : "#5daee8";
  const dark = muted ? "#8f7a59" : "#355347";
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 14;
  ctx.strokeStyle = dark;
  ctx.fillStyle = main;

  const drawers = {
    sun: () => drawSun(ctx, main, dark),
    moon: () => drawMoon(ctx, main, dark),
    cloud: () => drawCloud(ctx, blue, dark),
    rain: () => drawRain(ctx, blue, dark),
    wind: () => drawWind(ctx, blue, dark),
    sky: () => drawSky(ctx, blue, main, dark),
    mountain: () => drawMountain(ctx, green, dark),
    water: () => drawWater(ctx, blue, dark),
    river: () => drawRiver(ctx, blue, dark),
    stone: () => drawStone(ctx, "#c9b99b", dark),
    field: () => drawField(ctx, "#d8bd67", dark),
    earth: () => drawEarth(ctx, "#b98555", dark),
    tree: () => drawTree(ctx, green, dark, 320, 286, 1.35),
    woods: () => {
      drawTree(ctx, green, dark, 242, 296, 1.05);
      drawTree(ctx, green, dark, 390, 296, 1.05);
    },
    forest: () => {
      drawTree(ctx, green, dark, 210, 300, 0.92);
      drawTree(ctx, green, dark, 320, 274, 1.2);
      drawTree(ctx, green, dark, 430, 300, 0.92);
    },
    grass: () => drawGrass(ctx, green, dark),
    flower: () => drawFlower(ctx, green, main, dark),
    bamboo: () => drawBamboo(ctx, green, dark),
    bird: () => drawBird(ctx, main, dark),
    fish: () => drawFish(ctx, blue, dark),
    horse: () => drawHorse(ctx, "#ba8251", dark),
    cow: () => drawCow(ctx, "#d9b782", dark),
    sheep: () => drawSheep(ctx, "#f3ead2", dark),
    bug: () => drawBug(ctx, green, dark),
    person: () => drawPerson(ctx, main, dark),
    mouth: () => drawMouth(ctx, "#f2938f", dark),
    hand: () => drawHand(ctx, "#f0b36d", dark),
    eye: () => drawEye(ctx, blue, dark),
    ear: () => drawEar(ctx, "#f0b36d", dark),
    foot: () => drawFoot(ctx, "#f0b36d", dark)
  };

  (drawers[type] || drawers.sun)();
  ctx.restore();
}

function circle(ctx, x, y, radius, fill) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  fill ? ctx.fill() : ctx.stroke();
}

function drawSun(ctx, fill, stroke) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 14;
  for (let i = 0; i < 8; i += 1) {
    const angle = (Math.PI * 2 * i) / 8;
    line(ctx, 320 + Math.cos(angle) * 112, 240 + Math.sin(angle) * 112, 320 + Math.cos(angle) * 156, 240 + Math.sin(angle) * 156);
  }
  ctx.fillStyle = fill;
  circle(ctx, 320, 240, 90, true);
  circle(ctx, 320, 240, 90, false);
}

function drawMoon(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  ctx.arc(344, 236, 110, Math.PI * 0.35, Math.PI * 1.65);
  ctx.bezierCurveTo(252, 344, 248, 140, 344, 120);
  ctx.fill();
  ctx.stroke();
}

function drawCloud(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  ctx.arc(232, 264, 64, Math.PI, 0);
  ctx.arc(312, 224, 84, Math.PI, 0);
  ctx.arc(408, 264, 64, Math.PI, 0);
  ctx.lineTo(456, 304);
  ctx.lineTo(188, 304);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawRain(ctx, fill, stroke) {
  drawCloud(ctx, "#d8edf8", stroke);
  ctx.strokeStyle = fill;
  ctx.lineWidth = 14;
  [220, 296, 372, 448].forEach((x, index) => {
    line(ctx, x, 336, x - 24 + index * 6, 396);
  });
}

function drawWind(ctx, fill) {
  ctx.strokeStyle = fill;
  ctx.lineWidth = 18;
  [180, 244, 312].forEach((y, index) => {
    ctx.beginPath();
    ctx.moveTo(164, y);
    ctx.bezierCurveTo(284, y - 72, 356, y + 56, 464, y - 8);
    ctx.stroke();
    if (index === 1) {
      ctx.beginPath();
      ctx.moveTo(412, y + 8);
      ctx.bezierCurveTo(484, y + 32, 484, y + 92, 404, y + 96);
      ctx.stroke();
    }
  });
}

function drawSky(ctx, fill, sun, stroke) {
  ctx.strokeStyle = fill;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(156, 316);
  ctx.bezierCurveTo(252, 264, 376, 264, 476, 316);
  ctx.stroke();
  ctx.fillStyle = sun;
  circle(ctx, 320, 180, 62, true);
  ctx.strokeStyle = stroke;
  circle(ctx, 320, 180, 62, false);
}

function drawMountain(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  ctx.moveTo(124, 352);
  ctx.lineTo(224, 172);
  ctx.lineTo(300, 300);
  ctx.lineTo(388, 148);
  ctx.lineTo(520, 352);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawWater(ctx, fill) {
  ctx.strokeStyle = fill;
  ctx.lineWidth = 18;
  [172, 244, 316].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(144, y);
    ctx.bezierCurveTo(220, y - 60, 296, y + 60, 372, y);
    ctx.bezierCurveTo(428, y - 40, 476, y - 12, 516, y);
    ctx.stroke();
  });
}

function drawRiver(ctx, fill) {
  ctx.strokeStyle = fill;
  ctx.lineWidth = 22;
  [236, 320, 404].forEach((x) => {
    ctx.beginPath();
    ctx.moveTo(x, 116);
    ctx.bezierCurveTo(x - 52, 196, x + 52, 272, x, 364);
    ctx.stroke();
  });
}

function drawStone(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  ctx.moveTo(192, 312);
  ctx.lineTo(252, 176);
  ctx.lineTo(404, 152);
  ctx.lineTo(472, 264);
  ctx.lineTo(408, 356);
  ctx.lineTo(252, 360);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawField(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 14;
  ctx.fillRect(184, 140, 272, 272);
  ctx.strokeRect(184, 140, 272, 272);
  line(ctx, 320, 140, 320, 412);
  line(ctx, 184, 276, 456, 276);
}

function drawEarth(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  ctx.moveTo(144, 348);
  ctx.quadraticCurveTo(320, 264, 496, 348);
  ctx.lineTo(496, 392);
  ctx.lineTo(144, 392);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  line(ctx, 320, 308, 320, 184);
  line(ctx, 260, 252, 380, 252);
}

function drawTree(ctx, fill, stroke, x, y, scale) {
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  ctx.lineWidth = 12 * scale;
  circle(ctx, x, y - 86 * scale, 58 * scale, true);
  circle(ctx, x, y - 86 * scale, 58 * scale, false);
  ctx.strokeStyle = "#8a633e";
  line(ctx, x, y - 36 * scale, x, y + 70 * scale);
  line(ctx, x, y + 2 * scale, x - 42 * scale, y + 42 * scale);
  line(ctx, x, y + 2 * scale, x + 42 * scale, y + 42 * scale);
}

function drawGrass(ctx, fill, stroke) {
  ctx.strokeStyle = fill;
  ctx.lineWidth = 17;
  for (let i = 0; i < 7; i += 1) {
    const x = 192 + i * 44;
    ctx.beginPath();
    ctx.moveTo(x, 352);
    ctx.quadraticCurveTo(x - 28, 264, x + (i % 2 ? 20 : -20), 184);
    ctx.stroke();
  }
  ctx.strokeStyle = stroke;
  line(ctx, 156, 356, 488, 356);
}

function drawFlower(ctx, green, fill, stroke) {
  ctx.strokeStyle = green;
  ctx.lineWidth = 16;
  line(ctx, 320, 368, 320, 248);
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  [
    [320, 164],
    [256, 224],
    [384, 224],
    [288, 252],
    [352, 252]
  ].forEach(([x, y]) => {
    circle(ctx, x, y, 42, true);
    circle(ctx, x, y, 42, false);
  });
  ctx.fillStyle = "#ffe49a";
  circle(ctx, 320, 224, 34, true);
  circle(ctx, 320, 224, 34, false);
}

function drawBamboo(ctx, fill, stroke) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 13;
  [272, 368].forEach((x) => {
    line(ctx, x, 140, x, 368);
    line(ctx, x - 32, 212, x + 32, 212);
    line(ctx, x - 32, 288, x + 32, 288);
    ctx.strokeStyle = fill;
    ctx.beginPath();
    ctx.moveTo(x, 212);
    ctx.quadraticCurveTo(x - 92, 188, x - 92, 124);
    ctx.moveTo(x, 288);
    ctx.quadraticCurveTo(x + 92, 264, x + 92, 200);
    ctx.stroke();
    ctx.strokeStyle = stroke;
  });
}

function drawBird(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  circle(ctx, 308, 248, 92, true);
  circle(ctx, 308, 248, 92, false);
  ctx.beginPath();
  ctx.moveTo(392, 236);
  ctx.lineTo(476, 208);
  ctx.lineTo(408, 284);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#27352f";
  circle(ctx, 344, 212, 10, true);
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  ctx.moveTo(236, 288);
  ctx.quadraticCurveTo(176, 332, 144, 380);
  ctx.stroke();
}

function drawFish(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  ctx.moveTo(172, 248);
  ctx.quadraticCurveTo(288, 140, 436, 248);
  ctx.quadraticCurveTo(288, 356, 172, 248);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(436, 248);
  ctx.lineTo(508, 180);
  ctx.lineTo(508, 316);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#27352f";
  circle(ctx, 244, 224, 10, true);
}

function drawHorse(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.fillRect(212, 224, 208, 92);
  ctx.strokeRect(212, 224, 208, 92);
  circle(ctx, 440, 196, 48, true);
  circle(ctx, 440, 196, 48, false);
  line(ctx, 244, 316, 232, 384);
  line(ctx, 380, 316, 396, 384);
  ctx.beginPath();
  ctx.moveTo(200, 240);
  ctx.quadraticCurveTo(156, 208, 152, 164);
  ctx.stroke();
}

function drawCow(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  circle(ctx, 320, 252, 104, true);
  circle(ctx, 320, 252, 104, false);
  ctx.beginPath();
  ctx.moveTo(248, 164);
  ctx.quadraticCurveTo(208, 96, 164, 156);
  ctx.moveTo(392, 164);
  ctx.quadraticCurveTo(432, 96, 476, 156);
  ctx.stroke();
  ctx.fillStyle = "#27352f";
  circle(ctx, 284, 240, 10, true);
  circle(ctx, 356, 240, 10, true);
}

function drawSheep(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  [224, 288, 352, 416, 320].forEach((x, index) => {
    circle(ctx, x, index === 4 ? 204 : 264, 58, true);
    circle(ctx, x, index === 4 ? 204 : 264, 58, false);
  });
  ctx.beginPath();
  ctx.moveTo(252, 168);
  ctx.quadraticCurveTo(208, 108, 164, 164);
  ctx.moveTo(388, 168);
  ctx.quadraticCurveTo(432, 108, 476, 164);
  ctx.stroke();
}

function drawBug(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  [224, 304, 384].forEach((x) => {
    circle(ctx, x, 256, 56, true);
    circle(ctx, x, 256, 56, false);
  });
  line(ctx, 172, 212, 128, 164);
  line(ctx, 172, 300, 128, 348);
  line(ctx, 436, 212, 492, 164);
  line(ctx, 436, 300, 492, 348);
}

function drawPerson(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  circle(ctx, 320, 156, 56, true);
  circle(ctx, 320, 156, 56, false);
  line(ctx, 320, 216, 320, 312);
  line(ctx, 320, 248, 232, 300);
  line(ctx, 320, 248, 408, 300);
  line(ctx, 320, 312, 252, 396);
  line(ctx, 320, 312, 388, 396);
}

function drawMouth(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.fillRect(184, 172, 272, 176);
  ctx.strokeRect(184, 172, 272, 176);
}

function drawHand(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  circle(ctx, 320, 308, 76, true);
  circle(ctx, 320, 308, 76, false);
  [224, 272, 320, 368, 416].forEach((x, index) => {
    line(ctx, 320, 276, x, 140 + Math.abs(index - 2) * 24);
  });
}

function drawEye(ctx, fill, stroke) {
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  ctx.moveTo(144, 248);
  ctx.quadraticCurveTo(320, 116, 496, 248);
  ctx.quadraticCurveTo(320, 380, 144, 248);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fill;
  circle(ctx, 320, 248, 56, true);
  circle(ctx, 320, 248, 56, false);
}

function drawEar(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  ctx.moveTo(356, 136);
  ctx.bezierCurveTo(204, 116, 196, 356, 332, 368);
  ctx.bezierCurveTo(436, 376, 464, 252, 364, 248);
  ctx.stroke();
}

function drawFoot(ctx, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  ctx.moveTo(224, 176);
  ctx.quadraticCurveTo(300, 168, 328, 256);
  ctx.quadraticCurveTo(388, 260, 440, 312);
  ctx.quadraticCurveTo(368, 388, 232, 352);
  ctx.quadraticCurveTo(184, 268, 224, 176);
  ctx.fill();
  ctx.stroke();
  [388, 424, 460].forEach((x, index) => {
    circle(ctx, x, 292 + index * 20, 16, true);
    circle(ctx, x, 292 + index * 20, 16, false);
  });
}

function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function setupTraceCanvas(canvas) {
  clearCanvas(canvas);
  const ctx = canvas.getContext("2d");
  let drawing = false;

  const draw = (event) => {
    if (!drawing) return;
    const point = getCanvasPoint(canvas, event);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
  };

  const start = (event) => {
    event.preventDefault();
    if (canvas.setPointerCapture) {
      canvas.setPointerCapture(event.pointerId);
    }
    const point = getCanvasPoint(canvas, event);
    drawing = true;
    ctx.strokeStyle = "#ff9f43";
    ctx.lineWidth = 24;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
  };

  const stop = () => {
    drawing = false;
  };

  canvas.addEventListener("pointerdown", start);
  canvas.addEventListener("pointermove", draw);
  canvas.addEventListener("pointerup", stop);
  canvas.addEventListener("pointercancel", stop);
  canvas.addEventListener("pointerleave", stop);
}

function getCanvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height
  };
}

function clearCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

readProgress();
render();
