(function(){ var pack = {
  "week": 19,
  "level": "N4",
  "week_title": "使役被动形与推量表达三剑客（ようだ・みたいだ・らしい）",
  "lessons": [
    {
      "day": 91,
      "week": 19,
      "weekday": "周一",
      "level": "N4",
      "title": "使役被动形（〜させられる）：表达“被迫做某事 / 不情愿地做了”",
      "subtitle": "攻克日语动词最后一个核心变形「使役被动」，听懂同事吐槽“被迫加班/被叫去喝酒”",
      "estimated_minutes": 50,
      "theme_tags": ["使役被动形", "N4压轴变形", "职场吐槽"],
      "pronunciation_note": {
        "title": "使役被动变形规则（记住缩略形「〜される」！）",
        "content": "一类动词常缩略为 **あ段 + されます**（書きます→書かされます、飲みます→飲まされます、待ちます→待たされます；但 し 结尾不缩略：話させられます）；二类：去ます+させられます（食べさせられます）；三类：させられます・こさせられます。",
        "examples": [
          { "surface": "待たされました", "reading": "またされました", "romaji": "matasaremashita", "speak_text": "一時間待たされました", "pitch": 5, "pitch_label": "⑤", "meaning": "被迫等了很久" },
          { "surface": "残業させられました", "reading": "ざんぎょうさせられました", "romaji": "zangyou saseraremashita", "speak_text": "残業させられました", "pitch": 0, "pitch_label": "⓪", "meaning": "被迫加班了" }
        ]
      },
      "vocabulary": [
        {
          "id": "d091-v01",
          "word": "待たされます",
          "reading": "またされます",
          "tokens": [{ "text": "待", "reading": "ま", "romaji": "ma" }, { "text": "たされます", "reading": "たされます", "romaji": "tasaremasu" }],
          "romaji": "matasaremasu",
          "pitch": 5,
          "pitch_label": "⑤",
          "pos": "使役被动",
          "keigo_level": "高频口语",
          "meaning": "被迫等待、被晾着等",
          "note": "「お待たせいたしました（让您久等了）」其实就是「待たせる（让对方等）」的谦让语！",
          "example": {
            "tokens": [
              { "text": "病院", "reading": "びょういん", "romaji": "Byouin" },
              { "text": "で", "reading": "で", "romaji": "de" },
              { "text": "二時間", "reading": "にじかん", "romaji": "nijikan" },
              { "text": "も", "reading": "も", "romaji": "mo" },
              { "text": "待たされました。", "reading": "またされました。", "romaji": "matasaremashita." }
            ],
            "plain_jp": "病院で二時間も待たされました。",
            "zh": "在医院被迫等了足足两个小时。"
          }
        }
      ],
      "grammar": [
        {
          "id": "d091-g01",
          "pattern": "人1 は 人2 に + 动词使役被动形",
          "romaji": "A wa B ni V-causative-passive",
          "meaning": "A 被 B 迫使做某事（带有无奈、辛苦的语气）",
          "formation": "逼迫者用助词「に」标示",
          "explanation": "至此，你已经学完了日语动词的**全部变形**（ます・て・ない・辞书・た・可能・意向・命令・禁止・条件・被动・使役・使役被动）！以后 N3–N1 再也没有新的动词变形了！",
          "workplace_tip": "注意：职场正式场合尽量不要当着领导面用使役被动抱怨，但和熟同事私下交流或看日剧、考 JLPT 极高频。",
          "examples": [
            {
              "tokens": [
                { "text": "急", "reading": "きゅう", "romaji": "Kyuu" },
                { "text": "に", "reading": "に", "romaji": "ni" },
                { "text": "発表", "reading": "はっぴょう", "romaji": "happyou" },
                { "text": "を", "reading": "を", "romaji": "o" },
                { "text": "させられました。", "reading": "させられました。", "romaji": "saseraremashita." }
              ],
              "plain_jp": "急に発表をさせられました。",
              "zh": "临时被赶鸭子上架做了汇报。"
            }
          ]
        }
      ],
      "keigo_spotlight": {
        "title": "让客户久等时的标准致歉",
        "casual": "待たせてごめん！",
        "polite": "大変お待たせいたしました。",
        "tip": "无论电话保持还是前台让客人等了 1 分钟，回来第一句必说「大変お待たせいたしました」。"
      },
      "dialogue": {
        "title": "下班后和同事轻松吐槽",
        "setting": "下班路上，小李向小王吐槽白天在银行排队等太久。",
        "lines": [
          {
            "speaker": "李",
            "voice": "female",
            "tokens": [
              { "text": "今日", "reading": "きょう", "romaji": "Kyou" },
              { "text": "は", "reading": "は", "romaji": "wa" },
              { "text": "銀行", "reading": "ぎんこう", "romaji": "ginkou" },
              { "text": "で", "reading": "で", "romaji": "de" },
              { "text": "一時間", "reading": "いちじかん", "romaji": "ichijikan" },
              { "text": "も", "reading": "も", "romaji": "mo" },
              { "text": "待たされましたよ。", "reading": "またされましたよ。", "romaji": "matasaremashita yo." }
            ],
            "plain_jp": "今日は銀行で一時間も待たされましたよ。",
            "zh": "今天在银行被硬生生晾着等了一个小时呢。"
          },
          {
            "speaker": "王",
            "voice": "male",
            "tokens": [
              { "text": "それは", "reading": "それは", "romaji": "Sore wa" },
              { "text": "大変", "reading": "たいへん", "romaji": "taihen" },
              { "text": "でしたね。", "reading": "でしたね。", "romaji": "deshita ne." }
            ],
            "plain_jp": "それは大変でしたね。",
            "zh": "那可真是够呛啊。"
          }
        ]
      },
      "quiz": [
        {
          "type": "choice",
          "question": "“被部长要求写报告”，正确的使役被动形是？",
          "options": ["部長にレポートを書かされました。", "部長にレポートを書きました。", "部長にレポートを書けます。", "部長にレポートを書いてあげました。"],
          "answer": 0,
          "explanation": "「書きます」的使役被动缩略形为「書かされます」。"
        }
      ]
    },
    {
      "day": 92,
      "week": 19,
      "weekday": "周二",
      "level": "N4",
      "title": "推测与比喻「〜ようです / 〜みたいです」",
      "subtitle": "学会凭感官或客观线索做出委婉判断（“好像出故障了”“似乎还在开会”）",
      "estimated_minutes": 50,
      "theme_tags": ["ようです", "みたいです", "委婉判断"],
      "pronunciation_note": {
        "title": "「ようです（书面/正式）」vs「みたいです（口语）」",
        "content": "两者意思几乎完全相同，但接续有小区别：名词接「ようです」加 **の**（雨のようです），接「みたいです」直接接（雨みたいです）；な形容词接「ようです」加 **な**，接「みたいです」直接接！",
        "examples": [
          { "surface": "故障のようです", "reading": "こしょうのようです", "romaji": "koshou no you desu", "speak_text": "故障のようです", "pitch": 0, "pitch_label": "⓪", "meaning": "好像出故障了（正式）" },
          { "surface": "故障みたいです", "reading": "こしょうみたいです", "romaji": "koshou mitai desu", "speak_text": "故障みたいです", "pitch": 0, "pitch_label": "⓪", "meaning": "好像坏了（口语）" }
        ]
      },
      "vocabulary": [
        {
          "id": "d092-v01",
          "word": "〜ようです / 〜みたいです",
          "reading": "〜ようです / 〜みたいです",
          "tokens": [{ "text": "ようです", "reading": "ようです", "romaji": "you desu" }],
          "romaji": "you desu / mitai desu",
          "pitch": 1,
          "pitch_label": "①",
          "pos": "助动词",
          "keigo_level": "职场核心",
          "meaning": "好像……、似乎……（客观推测或比喻）",
          "note": "指出对方文件疑似有误时，用「少し違っているようです（似乎有点出入）」比直接说「間違っています」情商高十倍！",
          "example": {
            "tokens": [
              { "text": "ファイル", "reading": "ファイル", "romaji": "Fairu" },
              { "text": "が", "reading": "が", "romaji": "ga" },
              { "text": "開けない", "reading": "あけない", "romaji": "akenai" },
              { "text": "ようです。", "reading": "ようです。", "romaji": "you desu." }
            ],
            "plain_jp": "ファイルが開けないようです。",
            "zh": "文件似乎打不开。"
          }
        }
      ],
      "grammar": [
        {
          "id": "d092-g01",
          "pattern": "简体（名词の/な形な）+ ようです ／ 简体（去だ）+ みたいです",
          "romaji": "Plain (N no / na-na) you desu / Plain mitai desu",
          "meaning": "根据眼前线索判断“似乎……”",
          "formation": "正式报告/对客户用「ようです」，同事口语用「みたいです」",
          "explanation": "委婉指出错误或分析故障原因时，加上「〜ようです」留有余地，是日本职场沟通的润滑油。",
          "workplace_tip": "「こちらに少し誤字があるようです（这里似乎有一点错别字）」——绝不会让写文档的同事下不来台！",
          "examples": [
            {
              "tokens": [
                { "text": "田中", "reading": "たなか", "romaji": "Tanaka" },
                { "text": "様", "reading": "さま", "romaji": "sama" },
                { "text": "は", "reading": "は", "romaji": "wa" },
                { "text": "もう", "reading": "もう", "romaji": "mou" },
                { "text": "到着された", "reading": "とうちゃくされた", "romaji": "touchaku sareta" },
                { "text": "ようです。", "reading": "ようです。", "romaji": "you desu." }
              ],
              "plain_jp": "田中様はもう到着されたようです。",
              "zh": "田中先生似乎已经到了。"
            }
          ]
        }
      ],
      "keigo_spotlight": {
        "title": "委婉指出对方资料/报价中的错误",
        "casual": "ここ間違ってるよ。",
        "polite": "恐れ入りますが、こちらの数字が少し異なっているようです。ご確認いただけますでしょうか。",
        "tip": "用「異なっているようです（似乎有所不同）」代替「間違っています（你写错了）」，尽显商务修养！"
      },
      "dialogue": {
        "title": "委婉提醒同事合同金额似乎有误",
        "setting": "小王帮高桥复核合同，发现一处金额似乎多写了一个零。",
        "lines": [
          {
            "speaker": "王",
            "voice": "male",
            "tokens": [
              { "text": "高橋", "reading": "たかはし", "romaji": "Takahashi" },
              { "text": "さん、", "reading": "さん、", "romaji": "san," },
              { "text": "ここの", "reading": "ここの", "romaji": "koko no" },
              { "text": "金額", "reading": "きんがく", "romaji": "kingaku" },
              { "text": "ですが、", "reading": "ですが、", "romaji": "desu ga," },
              { "text": "ゼロ", "reading": "ゼロ", "romaji": "zero" },
              { "text": "が", "reading": "が", "romaji": "ga" },
              { "text": "一つ", "reading": "ひとつ", "romaji": "hitotsu" },
              { "text": "多い", "reading": "おおい", "romaji": "ooi" },
              { "text": "ようですよ。", "reading": "ようですよ。", "romaji": "you desu yo." }
            ],
            "plain_jp": "高橋さん、ここの金額ですが、ゼロが一つ多いようですよ。",
            "zh": "高桥，这里的金额好像多了一个零哦。"
          }
        ]
      },
      "quiz": [
        {
          "type": "choice",
          "question": "“好像是机器故障（故障）”，以下接续完全正确的是？",
          "options": ["故障ようです。", "故障のようです。", "故障なようです。", "故障だようです。"],
          "answer": 1,
          "explanation": "名词接「ようです」必须加「の」→「故障のようです」。"
        }
      ]
    },
    {
      "day": 93,
      "week": 19,
      "weekday": "周三",
      "level": "N4",
      "title": "「〜らしいです（听说/像……一样）」与四类推量总对比",
      "subtitle": "彻底理清「そうだ・ようだ・みたいだ・らしい」四大推量词的细微差别",
      "estimated_minutes": 50,
      "theme_tags": ["らしいです", "推量四剑客", "N4必考"],
      "pronunciation_note": {
        "title": "「らしい」的两种含义",
        "content": "① 接简体形（名词/な形去だ）：听说/好像（客观传闻推测：明日雨らしいです）；② 接名词：典型特征、“像……的样子”（プロらしい仕事＝专业水准的工作）。",
        "examples": [
          { "surface": "中止らしいです", "reading": "ちゅうしらしいです", "romaji": "chuushi rashii desu", "speak_text": "イベントは中止らしいです", "pitch": 0, "pitch_label": "⓪", "meaning": "听说取消了" },
          { "surface": "プロらしい", "reading": "プロらしい", "romaji": "puro rashii", "speak_text": "プロらしい対応", "pitch": 0, "pitch_label": "⓪", "meaning": "很有专业范儿的" }
        ]
      },
      "vocabulary": [
        {
          "id": "d093-v01",
          "word": "らしいです",
          "reading": "らしいです",
          "tokens": [{ "text": "らしいです", "reading": "らしいです", "romaji": "rashii desu" }],
          "romaji": "rashii desu",
          "pitch": 2,
          "pitch_label": "②",
          "pos": "助动词",
          "keigo_level": "通用",
          "meaning": "听说……、好像…… / 有……风范的",
          "note": "名词和な形容词直接接「らしい」，不加「の」也不加「な」！",
          "example": {
            "tokens": [
              { "text": "来月", "reading": "らいげつ", "romaji": "Raigetsu" },
              { "text": "から", "reading": "から", "romaji": "kara" },
              { "text": "新しい", "reading": "あたらしい", "romaji": "atarashii" },
              { "text": "制度", "reading": "せいど", "romaji": "seido" },
              { "text": "が", "reading": "が", "romaji": "ga" },
              { "text": "始まる", "reading": "はじまる", "romaji": "hajimaru" },
              { "text": "らしいです。", "reading": "らしいです。", "romaji": "rashii desu." }
            ],
            "plain_jp": "来月から新しい制度が始まるらしいです。",
            "zh": "听说下个月起要实行新制度了。"
          }
        }
      ],
      "grammar": [
        {
          "id": "d093-g01",
          "pattern": "四大推量词终极速查：そうだ / ようだ / みたいだ / らしい",
          "romaji": "sou da / you da / mitai da / rashii",
          "meaning": "凭视觉外观(样态そうだ) / 凭线索推理(ようだ・みたいだ) / 凭传闻消息(传闻そうだ・らしい)",
          "formation": "名词接续对比：雨だそうです｜雨のようです｜雨みたいです｜雨らしいです",
          "explanation": "把上面那 4 个“雨”的接续默念三遍，JLPT N4/N3 推量语法题从此零失误！",
          "workplace_tip": "「プロらしい対応ですね（真是专业级的应对！）」是夸同事的绝佳赞美。",
          "examples": [
            {
              "tokens": [
                { "text": "さすが", "reading": "さすが", "romaji": "Sasuga" },
                { "text": "プロらしい", "reading": "プロらしい", "romaji": "puro rashii" },
                { "text": "資料", "reading": "しりょう", "romaji": "shiryou" },
                { "text": "ですね。", "reading": "ですね。", "romaji": "desu ne." }
              ],
              "plain_jp": "さすがプロらしい資料ですね。",
              "zh": "不愧是专业水准的资料呢！"
            }
          ]
        }
      ],
      "keigo_spotlight": {
        "title": "商务中表达“不愧是……”",
        "casual": "すごいね！",
        "polite": "さすがプロらしい素晴らしいご提案ですね。",
        "tip": "「さすが（不愧是）」+「〜らしい」，赞美合作伙伴或资深前辈时极其自然真诚。"
      },
      "dialogue": {
        "title": "午休闲聊公司新福利政策",
        "setting": "小王和小李在食堂聊刚听到的公司新消息。",
        "lines": [
          {
            "speaker": "李",
            "voice": "female",
            "tokens": [
              { "text": "来月", "reading": "らいげつ", "romaji": "Raigetsu" },
              { "text": "から", "reading": "から", "romaji": "kara" },
              { "text": "フレックス", "reading": "フレックス", "romaji": "furekkusu" },
              { "text": "タイム", "reading": "タイム", "romaji": "taimu" },
              { "text": "が", "reading": "が", "romaji": "ga" },
              { "text": "始まる", "reading": "はじまる", "romaji": "hajimaru" },
              { "text": "らしいですよ。", "reading": "らしいですよ。", "romaji": "rashii desu yo." }
            ],
            "plain_jp": "来月からフレックスタイムが始まるらしいですよ。",
            "zh": "听说下个月起要实行弹性工作制了哦。"
          }
        ]
      },
      "quiz": [
        {
          "type": "choice",
          "question": "以下哪一组名词接续全部正确？",
          "options": ["雨のようです / 雨みたいです / 雨らしいです", "雨ようです / 雨のみたいです / 雨のらしいです", "雨なようです / 雨みたいです / 雨だらしいです", "雨のようです / 雨だみたいです / 雨らしいです"],
          "answer": 0,
          "explanation": "名词接 ようです 加「の」，接 みたいです 和 らしいです 直接接！"
        }
      ]
    },
    {
      "day": 94,
      "week": 19,
      "weekday": "周四",
      "level": "N4",
      "title": "「〜てくる / 〜ていく」：趋势变化与外出办事再回来",
      "subtitle": "掌握「忙しくなってきました（渐渐忙起来了）」「ちょっとコピーしてきます（我去复印一下就回来）」",
      "estimated_minutes": 50,
      "theme_tags": ["てくる", "ていく", "趋势与口语"],
      "pronunciation_note": {
        "title": "「〜てきます」的职场超高频用法：去干完某事立刻回来",
        "content": "去买咖啡就回来：「コーヒーを買ってきます」；去复印一下就回来：「資料をコピーしてきます」；渐渐变暖和/忙起来：「だんだん忙しくなってきました」。",
        "examples": [
          { "surface": "コピーしてきます", "reading": "コピーしてきます", "romaji": "kopii shite kimasu", "speak_text": "ちょっとコピーしてきます", "pitch": 0, "pitch_label": "⓪", "meaning": "我去复印一下就回来" },
          { "surface": "慣れてきました", "reading": "なれてきました", "romaji": "narete kimashita", "speak_text": "だいぶ慣れてきました", "pitch": 0, "pitch_label": "⓪", "meaning": "渐渐习惯起来了" }
        ]
      },
      "vocabulary": [
        {
          "id": "d094-v01",
          "word": "〜てきます / 〜ていきます",
          "reading": "〜てきます / 〜ていきます",
          "tokens": [{ "text": "てきます", "reading": "てきます", "romaji": "te kimasu" }],
          "romaji": "te kimasu / te ikimasu",
          "pitch": 3,
          "pitch_label": "③",
          "pos": "补助动词",
          "keigo_level": "高频核心",
          "meaning": "（过去到现在）渐渐……起来 / 去做了再回来 ｜ （现在向未来）持续……下去",
          "note": "表决心：「これからも頑張っていきます（今后也会继续努力下去）」。",
          "example": {
            "tokens": [
              { "text": "これから", "reading": "これから", "romaji": "Korekara" },
              { "text": "もっと", "reading": "もっと", "romaji": "motto" },
              { "text": "改善して", "reading": "かいぜんして", "romaji": "kaizen shite" },
              { "text": "いきます。", "reading": "いきます。", "romaji": "ikimasu." }
            ],
            "plain_jp": "これからもっと改善していきます。",
            "zh": "今后我们会持续改进下去。"
          }
        }
      ],
      "grammar": [
        {
          "id": "d094-g01",
          "pattern": "Vて形 + きます（由过去至今的变化 / 去了再回） ／ Vて形 + いきます（从今往后持续）",
          "romaji": "V-te kimasu / V-te ikimasu",
          "meaning": "时间轴上的「来（至今）」与「去（向未来）」",
          "formation": "动词て形 + きます / いきます",
          "explanation": "把时间想象成一条轴：站在“现在”，从过去朝你走来的是「〜てきました（至今一直如此/渐渐变……）」，从你走向未来的是「〜ていきます（今后继续……下去）」。",
          "workplace_tip": "年度总结汇报必用双绝句：「これまで努力してきました（至今一直努力着）」「今後も成長していきます（今后也将继续成长）」。",
          "examples": [
            {
              "tokens": [
                { "text": "日本語", "reading": "にほんご", "romaji": "Nihongo" },
                { "text": "が", "reading": "が", "romaji": "ga" },
                { "text": "だんだん", "reading": "だんだん", "romaji": "dandan" },
                { "text": "分かる", "reading": "わかる", "romaji": "wakaru" },
                { "text": "ように", "reading": "ように", "romaji": "you ni" },
                { "text": "なってきました。", "reading": "なってきました。", "romaji": "natte kimashita." }
              ],
              "plain_jp": "日本語がだんだん分かるようになってきました。",
              "zh": "日语渐渐变得能听懂了。"
            }
          ]
        }
      ],
      "keigo_spotlight": {
        "title": "暂时离开座位去办事",
        "casual": "ちょっとトイレ行ってくる。",
        "polite": "少々席を外します（离席一下）／ 資料を取ってまいります（去取份资料就回来）。",
        "tip": "「席を外す（せきをはずす，暂时离席）」是办公室礼貌报备神词。"
      },
      "dialogue": {
        "title": "中途去打印机取文件并聊近期业务趋势",
        "setting": "小王离开工位去拿打印好的合同。",
        "lines": [
          {
            "speaker": "王",
            "voice": "male",
            "tokens": [
              { "text": "佐藤", "reading": "さとう", "romaji": "Satou" },
              { "text": "さん、", "reading": "さん、", "romaji": "san," },
              { "text": "ちょっと", "reading": "ちょっと", "romaji": "chotto" },
              { "text": "資料", "reading": "しりょう", "romaji": "shiryou" },
              { "text": "を", "reading": "を", "romaji": "o" },
              { "text": "コピーしてきます。", "reading": "コピーしてきます。", "romaji": "kopii shite kimasu." }
            ],
            "plain_jp": "佐藤さん、ちょっと資料をコピーしてきます。",
            "zh": "佐藤前辈，我去复印一下资料就回来。"
          }
        ]
      },
      "quiz": [
        {
          "type": "choice",
          "question": "“今后我们也会继续努力推进下去”，应选用？",
          "options": ["頑張っていきます", "頑張ってきます", "頑張ってあります", "頑張ってしまいます"],
          "answer": 0,
          "explanation": "从现在面向未来的持续行动用「〜ていきます」。"
        }
      ]
    },
    {
      "day": 95,
      "week": 19,
      "weekday": "周五",
      "level": "N4",
      "title": "Week 19 复盘：动词全变形通关庆典",
      "subtitle": "恭喜攻克日语全部动词变形 + 推量四剑客 + 时间轴 てくる/ていく！",
      "estimated_minutes": 45,
      "theme_tags": ["动词全通关", "周复盘", "N4进阶"],
      "pronunciation_note": {
        "title": "你已经掌握了 N5→N1 所需的全部动词变形！",
        "content": "从下周起（Week 20–24），我们将专注 N4 高阶逻辑句型、商务电话邮件、报联商实战与 JLPT N4 全真模拟考！",
        "examples": [
          { "surface": "続けていきます", "reading": "つづけていきます", "romaji": "tsuzukete ikimasu", "speak_text": "これからも続けていきます", "pitch": 0, "pitch_label": "⓪", "meaning": "今后继续坚持下去" }
        ]
      },
      "vocabulary": [
        {
          "id": "d095-v01",
          "word": "続けます",
          "reading": "つづけます",
          "tokens": [{ "text": "続", "reading": "つづ", "romaji": "tsuzu" }, { "text": "けます", "reading": "けます", "romaji": "kemasu" }],
          "romaji": "tsuzukemasu",
          "pitch": 4,
          "pitch_label": "④",
          "pos": "二类动词",
          "keigo_level": "通用",
          "meaning": "继续、坚持",
          "note": "「日本語の勉強を続けていきます（继续坚持学日语）」。",
          "example": {
            "tokens": [
              { "text": "毎日", "reading": "まいにち", "romaji": "Mainichi" },
              { "text": "日本語", "reading": "にほんご", "romaji": "Nihongo" },
              { "text": "の", "reading": "の", "romaji": "no" },
              { "text": "勉強", "reading": "べんきょう", "romaji": "benkyou" },
              { "text": "を", "reading": "を", "romaji": "o" },
              { "text": "続けていきます。", "reading": "つづけていきます。", "romaji": "tsuzukete ikimasu." }
            ],
            "plain_jp": "毎日日本語の勉強を続けていきます。",
            "zh": "我会继续坚持每天学习日语。"
          }
        }
      ],
      "grammar": [
        {
          "id": "d095-g01",
          "pattern": "Week 19 核心句型总结",
          "romaji": "Causative-passive / Youda / Mitaida / Rashii / Tekuru-Teiku",
          "meaning": "表达细腻情绪、委婉推理与时间延续",
          "formation": "本周末建议用网页闪卡把 Week 18–19 的敬语与推量词刷一遍。",
          "explanation": "掌握了委婉判断（ようです）与时间推进（てきます/ていきます），你的日语听起来已经极具成熟感。",
          "workplace_tip": "「だんだんコツがつかめてきました（渐渐掌握窍门了）」。",
          "examples": [
            {
              "tokens": [
                { "text": "少しずつ", "reading": "すこしずつ", "romaji": "Sukoshi zutsu" },
                { "text": "自信", "reading": "じしん", "romaji": "jishin" },
                { "text": "が", "reading": "が", "romaji": "ga" },
                { "text": "ついてきました。", "reading": "ついてきました。", "romaji": "tsuite kimashita." }
              ],
              "plain_jp": "少しずつ自信がついてきました。",
              "zh": "渐渐有了自信。"
            }
          ]
        }
      ],
      "keigo_spotlight": {
        "title": "表达长期合作愿景",
        "casual": "これからもずっとよろしくね。",
        "polite": "今後とも末永くお付き合いいただけますと幸いです。",
        "tip": "「〜と幸いです（若能……将不胜荣幸）」是高级商务邮件最优雅的结语之一！"
      },
      "dialogue": {
        "title": "周五复盘学习与工作成长",
        "setting": "周五下班前小王与佐藤的轻松对话。",
        "lines": [
          {
            "speaker": "王",
            "voice": "male",
            "tokens": [
              { "text": "敬語", "reading": "けいご", "romaji": "Keigo" },
              { "text": "も", "reading": "も", "romaji": "mo" },
              { "text": "少しずつ", "reading": "すこしずつ", "romaji": "sukoshi zutsu" },
              { "text": "使える", "reading": "つかえる", "romaji": "tsukaeru" },
              { "text": "ように", "reading": "ように", "romaji": "you ni" },
              { "text": "なってきました。", "reading": "なってきました。", "romaji": "natte kimashita." }
            ],
            "plain_jp": "敬語も少しずつ使えるようになってきました。",
            "zh": "敬语也渐渐变得能派上用场了。"
          }
        ]
      },
      "quiz": [
        {
          "type": "choice",
          "question": "“我去买杯咖啡就回来”，最地道的日语是？",
          "options": ["コーヒーを買ってきます。", "コーヒーを買っていきます。", "コーヒーを買ってあります。", "コーヒーを買ってしまいます。"],
          "answer": 0,
          "explanation": "去办完事再回到原处使用「〜てきます」。"
        }
      ]
    }
  ]
}
; if (pack && Array.isArray(pack.lessons)) { window.JP_LESSONS = (window.JP_LESSONS || []).concat(pack.lessons); } })();
