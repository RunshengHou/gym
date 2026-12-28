window.TRAINING_PLAN = {
  warmup: [
    '3–5 分钟低冲击有氧：椭圆机或跑步机快走，RPE 3–4。',
    '猫牛 8 次；胸椎旋转 8 次/侧。',
    '墙滑 8 次；收下巴 8 次。',
    '髋屈肌拉伸 30 秒/侧；臀桥 10 次。',
    '踝泵/提踵 10 次/侧；第 1–2 周再加 1 组轻重量热身。'
  ],
  cooldown: [
    '3–5 分钟慢走，让心率降下来。',
    '胸前拉伸 30 秒/侧；髋屈肌拉伸 30 秒/侧。',
    '儿童式 30 秒；呼吸 5 次（吸气 4 秒、呼气 6 秒）。'
  ],
  versions: {
    four: {
      label: '4 天/周',
      schedule: '建议周一、周二、周四、周六；两次下肢之间至少隔 1 天。',
      cardioTarget: '力量后 25–30 分钟 × 4；休息日快走 30 分钟 × 2；约 160–180 分钟/周。',
      days: [
        {
          id: 'four-upper-a',
          name: '上肢 A',
          title: '上肢力量 A',
          focus: '胸背 · 后束 · 核心',
          duration: '60–75 分钟',
          exercises: [
            { id: 'four-upper-a-1', name: '坐式推胸', eq: 'EQ-022', eqName: '坐姿推胸机', sets: '3', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '背部贴紧靠垫，肩胛后缩，不要耸肩。', alt: '三合一推胸机 EQ-012 推胸模式' },
            { id: 'four-upper-a-2', name: '高位下拉', eq: 'EQ-021', eqName: '高位下拉 / 低位划船机', sets: '3', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '先沉肩，再把手肘向身体拉；不要后仰借力。', alt: '辅助引体向上机 EQ-016' },
            { id: 'four-upper-a-3', name: '坐姿划船', eq: 'EQ-020', eqName: '坐姿划船机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '75 秒', note: '胸口保持打开，肘部向后带。', alt: '挂片式低位划船机 EQ-024' },
            { id: 'four-upper-a-4', name: '反向飞鸟（后束）', eq: 'EQ-005', eqName: '蝴蝶机 / 反向飞鸟机', sets: '3', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '用后束发力，手臂微屈，不要耸肩。', alt: '弹力带面拉（如有）' },
            { id: 'four-upper-a-5', name: '坐姿三头肌伸展', eq: 'EQ-008', eqName: '坐姿三头肌伸展机', sets: '2', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '肘部固定，全程可控。', alt: '哑铃臂屈伸 EQ-028' },
            { id: 'four-upper-a-6', name: '二头肌弯举', eq: 'EQ-015', eqName: '二头肌弯举 / 三头肌伸展机', sets: '2', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '选择弯举模式，手腕保持中立。', alt: '哑铃弯举 EQ-028' },
            { id: 'four-upper-a-7', name: '坐式卷腹 / 背部伸展', eq: 'EQ-001', eqName: '坐式卷腹 / 背部伸展机', sets: '2', reps: '10–12 次', rpe: '6–7', rest: '60 秒', note: '收腹、肋骨下沉；腰不适时只做安全范围。', alt: '死虫 2×8 次/侧（自重）' }
          ],
          cardio: '椭圆机 25–30 分钟，RPE 4–5；或跑步机 4–5% 坡度快走。'
        },
        {
          id: 'four-lower-a',
          name: '下肢 A',
          title: '下肢力量 A',
          focus: '臀腿 · 核心 · 踝稳定',
          duration: '60–75 分钟',
          exercises: [
            { id: 'four-lower-a-1', name: '坐姿水平腿举', eq: 'EQ-004', eqName: '坐姿水平腿举机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '120 秒', note: '双脚踩稳，膝盖对准脚尖，不要锁死。', alt: '45° 斜板腿举机 EQ-014' },
            { id: 'four-lower-a-2', name: '俯卧腿弯举', eq: 'EQ-007', eqName: '俯卧腿弯举机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '75 秒', note: '骨盆贴紧垫子，避免腰部抬起。', alt: '坐式腿弯举 EQ-018' },
            { id: 'four-lower-a-3', name: '挂片式臀推', eq: 'EQ-010', eqName: '挂片式臀推机', sets: '3', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '收尾骨、夹臀；顶端不要用腰顶。', alt: '自重臀桥 3×10–12 次' },
            { id: 'four-lower-a-4', name: '髋外展', eq: 'EQ-011', eqName: '髋外展 / 内收双功能机', sets: '2', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '大腿外侧发力，控制回放。', alt: '侧向弹力带（如有）' },
            { id: 'four-lower-a-5', name: '坐姿腿屈伸', eq: 'EQ-002', eqName: '坐姿腿屈伸机', sets: '2', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '膝盖对准转轴，顶端不甩腿。', alt: '坐式腿弯举 / 腿屈伸机 EQ-018' },
            { id: 'four-lower-a-6', name: '核心：死虫', eq: null, eqName: null, sets: '2', reps: '8–12 次/侧', rpe: '6–7', rest: '60 秒', note: '下背贴地，呼气时伸出对侧手脚。', alt: '坐式卷腹 / 背部伸展 EQ-001' },
            { id: 'four-lower-a-7', name: '单腿站立（扶稳）', eq: null, eqName: null, sets: '2', reps: '20–30 秒/侧', rpe: '', rest: '30 秒', note: '踝旧伤：先扶稳，重心放在足中段。', alt: '双脚提踵 2×12–15 次' }
          ],
          cardio: '椭圆机或坡度快走 25–30 分钟；楼梯机只在踝部无不适时做 5–10 分钟。'
        },
        {
          id: 'four-upper-b',
          name: '上肢 B',
          title: '上肢力量 B',
          focus: '上斜推 · 背 · 手臂',
          duration: '60–75 分钟',
          exercises: [
            { id: 'four-upper-b-1', name: '挂片式上斜推胸', eq: 'EQ-006', eqName: '挂片式上斜推胸机', sets: '3', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '调好座椅，握把对准上胸，不要耸肩。', alt: '三合一推胸机 EQ-012 上斜模式' },
            { id: 'four-upper-b-2', name: '坐姿划船', eq: 'EQ-020', eqName: '坐姿划船机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '躯干稳定，不要用腰前后晃。', alt: '挂片式低位划船机 EQ-024' },
            { id: 'four-upper-b-3', name: '高位下拉', eq: 'EQ-021', eqName: '高位下拉 / 低位划船机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '沉肩下拉，肘部向下向后。', alt: '辅助引体向上机 EQ-016' },
            { id: 'four-upper-b-4', name: '蝴蝶机 / 反向飞鸟', eq: 'EQ-005', eqName: '蝴蝶机 / 反向飞鸟机', sets: '2', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '选夹胸或后束模式；动作全程放慢。', alt: '弹力带面拉（如有）' },
            { id: 'four-upper-b-5', name: '二头肌弯举 / 三头肌伸展', eq: 'EQ-015', eqName: '二头肌弯举 / 三头肌伸展机', sets: '2', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '选择当天模式，肘部稳定。', alt: '哑铃弯举 / 臂屈伸 EQ-028' },
            { id: 'four-upper-b-6', name: '坐姿三头肌伸展', eq: 'EQ-008', eqName: '坐姿三头肌伸展机', sets: '2', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '肘部固定，顶端不借力。', alt: '哑铃臂屈伸 EQ-028' },
            { id: 'four-upper-b-7', name: '哑铃侧平举', eq: 'EQ-028', eqName: '哑铃及可调训练凳', sets: '2', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '轻重量，肘部略屈，不要耸肩。', alt: '器械侧平举（如场内可用）' },
            { id: 'four-upper-b-8', name: '核心：死虫', eq: null, eqName: null, sets: '2', reps: '8–12 次/侧', rpe: '6–7', rest: '60 秒', note: '下背贴地，控制呼吸。', alt: '坐式卷腹 / 背部伸展 EQ-001' }
          ],
          cardio: '椭圆机或坡度快走 25–30 分钟，RPE 4–5。'
        },
        {
          id: 'four-lower-b',
          name: '下肢 B',
          title: '下肢力量 B',
          focus: '臀腿 · 单侧稳定',
          duration: '60–75 分钟',
          exercises: [
            { id: 'four-lower-b-1', name: '坐姿水平腿举', eq: 'EQ-004', eqName: '坐姿水平腿举机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '120 秒', note: '第 5 周起可换哈克深蹲；踝不稳或下背不适时继续腿举。膝盖对准脚尖。', alt: '哈克深蹲机 EQ-003；或摆臂深蹲机 EQ-019' },
            { id: 'four-lower-b-2', name: '坐式腿弯举', eq: 'EQ-018', eqName: '坐式腿弯举 / 腿屈伸机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '75 秒', note: '选择腿弯举模式，骨盆稳定。', alt: '俯卧腿弯举机 EQ-007' },
            { id: 'four-lower-b-3', name: '挂片式臀推', eq: 'EQ-010', eqName: '挂片式臀推机', sets: '3', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '收尾骨、夹臀；不要反弓腰。', alt: '自重臀桥 3×10–12 次' },
            { id: 'four-lower-b-4', name: '髋外展', eq: 'EQ-011', eqName: '髋外展 / 内收双功能机', sets: '2', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '控制回放，不借惯性。', alt: '侧向弹力带（如有）' },
            { id: 'four-lower-b-5', name: '坐姿腿屈伸', eq: 'EQ-002', eqName: '坐姿腿屈伸机', sets: '2', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '膝盖对准转轴，不甩腿。', alt: '坐式腿弯举 / 腿屈伸机 EQ-018' },
            { id: 'four-lower-b-6', name: '核心：坐式卷腹 / 背部伸展', eq: 'EQ-001', eqName: '坐式卷腹 / 背部伸展机', sets: '2', reps: '10–12 次', rpe: '6–7', rest: '60 秒', note: '收腹、肋骨下沉；腰不适时减小幅度。', alt: '死虫 2×8 次/侧（自重）' },
            { id: 'four-lower-b-7', name: '单腿站立（扶稳）', eq: null, eqName: null, sets: '2', reps: '20–30 秒/侧', rpe: '', rest: '30 秒', note: '踝旧伤：先扶稳，逐步减少手扶。', alt: '双脚提踵 2×12–15 次' }
          ],
          cardio: '椭圆机或坡度快走 25–30 分钟；楼梯机只在踝部无不适时做 5–10 分钟。'
        }
      ]
    },
    three: {
      label: '3 天/周',
      schedule: '建议周一、周三、周五；每次间隔至少 1 天。',
      cardioTarget: '力量后 25–30 分钟 × 3；休息日快走 30 分钟 × 2–3；约 150–180 分钟/周。',
      days: [
        {
          id: 'three-full-a',
          name: '全身 A',
          title: '全身力量 A',
          focus: '胸背 · 臀腿',
          duration: '60–75 分钟',
          exercises: [
            { id: 'three-full-a-1', name: '坐式推胸', eq: 'EQ-022', eqName: '坐姿推胸机', sets: '3', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '背部贴紧靠垫，肩胛后缩。', alt: '三合一推胸机 EQ-012' },
            { id: 'three-full-a-2', name: '高位下拉', eq: 'EQ-021', eqName: '高位下拉 / 低位划船机', sets: '3', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '先沉肩，再下拉。', alt: '辅助引体向上机 EQ-016' },
            { id: 'three-full-a-3', name: '坐姿水平腿举', eq: 'EQ-004', eqName: '坐姿水平腿举机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '120 秒', note: '膝盖对准脚尖，不锁死。', alt: '45° 斜板腿举机 EQ-014' },
            { id: 'three-full-a-4', name: '俯卧腿弯举', eq: 'EQ-007', eqName: '俯卧腿弯举机', sets: '2', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '75 秒', note: '骨盆贴紧垫子。', alt: '坐式腿弯举 EQ-018' },
            { id: 'three-full-a-5', name: '挂片式臀推', eq: 'EQ-010', eqName: '挂片式臀推机', sets: '2', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '收尾骨、夹臀。', alt: '自重臀桥 2×10–12 次' },
            { id: 'three-full-a-6', name: '反向飞鸟（后束）', eq: 'EQ-005', eqName: '蝴蝶机 / 反向飞鸟机', sets: '2', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '后束发力，不耸肩。', alt: '弹力带面拉（如有）' },
            { id: 'three-full-a-7', name: '核心：死虫', eq: null, eqName: null, sets: '2', reps: '8–12 次/侧', rpe: '6–7', rest: '60 秒', note: '下背贴地，呼气伸出对侧手脚。', alt: '坐式卷腹 / 背部伸展 EQ-001' }
          ],
          cardio: '椭圆机或坡度快走 25–30 分钟，RPE 4–5。'
        },
        {
          id: 'three-full-b',
          name: '全身 B',
          title: '全身力量 B',
          focus: '上斜 · 背 · 臀腿',
          duration: '60–75 分钟',
          exercises: [
            { id: 'three-full-b-1', name: '挂片式上斜推胸', eq: 'EQ-006', eqName: '挂片式上斜推胸机', sets: '3', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '调好座椅，握把对准上胸。', alt: '三合一推胸机 EQ-012' },
            { id: 'three-full-b-2', name: '坐姿划船', eq: 'EQ-020', eqName: '坐姿划船机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '躯干稳定，肘部向后。', alt: '挂片式低位划船机 EQ-024' },
            { id: 'three-full-b-3', name: '坐姿水平腿举', eq: 'EQ-004', eqName: '坐姿水平腿举机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '120 秒', note: '膝盖对准脚尖，不锁死。', alt: '哈克深蹲机 EQ-003（第 5 周起）' },
            { id: 'three-full-b-4', name: '髋外展', eq: 'EQ-011', eqName: '髋外展 / 内收双功能机', sets: '2', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '控制回放，不借惯性。', alt: '侧向弹力带（如有）' },
            { id: 'three-full-b-5', name: '二头肌弯举 / 三头肌伸展', eq: 'EQ-015', eqName: '二头肌弯举 / 三头肌伸展机', sets: '2', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '选择当天模式，肘部稳定。', alt: '哑铃弯举 / 臂屈伸 EQ-028' },
            { id: 'three-full-b-6', name: '坐姿三头肌伸展', eq: 'EQ-008', eqName: '坐姿三头肌伸展机', sets: '2', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '肘部固定，不借力。', alt: '哑铃臂屈伸 EQ-028' },
            { id: 'three-full-b-7', name: '核心：死虫', eq: null, eqName: null, sets: '2', reps: '8–12 次/侧', rpe: '6–7', rest: '60 秒', note: '下背贴地，控制呼吸。', alt: '坐式卷腹 / 背部伸展 EQ-001' }
          ],
          cardio: '椭圆机或坡度快走 25–30 分钟，RPE 4–5。'
        },
        {
          id: 'three-full-c',
          name: '全身 C',
          title: '全身力量 C',
          focus: '多推 · 拉 · 臀腿',
          duration: '60–75 分钟',
          exercises: [
            { id: 'three-full-c-1', name: '三合一推胸', eq: 'EQ-012', eqName: '三合一推胸 / 上斜推举 / 肩推机', sets: '3', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '先用推胸模式；肩不舒服就减小幅度。', alt: '坐姿推胸机 EQ-022' },
            { id: 'three-full-c-2', name: '高位下拉 / 低位划船', eq: 'EQ-021', eqName: '高位下拉 / 低位划船机', sets: '3', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '选高位下拉或低位划船，动作稳定。', alt: '坐姿划船机 EQ-020' },
            { id: 'three-full-c-3', name: '坐姿腿屈伸', eq: 'EQ-002', eqName: '坐姿腿屈伸机', sets: '2', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '膝盖对准转轴，不甩腿。', alt: '坐式腿弯举 / 腿屈伸机 EQ-018' },
            { id: 'three-full-c-4', name: '坐式腿弯举', eq: 'EQ-018', eqName: '坐式腿弯举 / 腿屈伸机', sets: '2', reps: '10–12 次', rpe: '6–7 → 7–8', rest: '75 秒', note: '选择腿弯举模式，骨盆稳定。', alt: '俯卧腿弯举机 EQ-007' },
            { id: 'three-full-c-5', name: '挂片式臀推', eq: 'EQ-010', eqName: '挂片式臀推机', sets: '2', reps: '8–12 次', rpe: '6–7 → 7–8', rest: '90 秒', note: '收尾骨、夹臀，不要反弓腰。', alt: '自重臀桥 2×10–12 次' },
            { id: 'three-full-c-6', name: '哑铃侧平举', eq: 'EQ-028', eqName: '哑铃及可调训练凳', sets: '2', reps: '12–15 次', rpe: '6–7 → 7–8', rest: '60 秒', note: '轻重量，肘部略屈，不耸肩。', alt: '器械侧平举（如场内可用）' },
            { id: 'three-full-c-7', name: '核心：坐式卷腹 / 背部伸展', eq: 'EQ-001', eqName: '坐式卷腹 / 背部伸展机', sets: '2', reps: '10–12 次', rpe: '6–7', rest: '60 秒', note: '收腹、肋骨下沉。', alt: '死虫 2×8 次/侧（自重）' }
          ],
          cardio: '椭圆机或坡度快走 25–30 分钟，RPE 4–5。'
        }
      ]
    }
  }
};
