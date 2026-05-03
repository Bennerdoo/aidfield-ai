export const seedData = {
  categories: [
    { id: 1, name: 'Cardiovascular', name_sw: 'Magonjwa ya Moyo', icon: 'heart', color: '#E51A24', scenario_count: 2 },
    { id: 2, name: 'Airway & Breathing', name_sw: 'Njia ya Hewa na Kupumua', icon: 'water', color: '#2196F3', scenario_count: 2 },
    { id: 3, name: 'Bleeding & Wounds', name_sw: 'Kuvuja Damu na Vidonda', icon: 'water-outline', color: '#D32F2F', scenario_count: 2 },
    { id: 4, name: 'Burns & Scalds', name_sw: 'Kuungua na Moto', icon: 'flame', color: '#FF6F00', scenario_count: 1 },
    { id: 5, name: 'Fractures & Sprains', name_sw: 'Mifupa na Kuteguka', icon: 'bandage', color: '#795548', scenario_count: 1 },
    { id: 6, name: 'Poisoning', name_sw: 'Sumu', icon: 'skull', color: '#7B1FA2', scenario_count: 1 },
    { id: 7, name: 'Seizures', name_sw: 'Kifafa na Degedege', icon: 'flash', color: '#4527A0', scenario_count: 1 },
    { id: 8, name: 'Trauma', name_sw: 'Majeraha', icon: 'warning', color: '#C62828', scenario_count: 1 },
  ],
  scenarios: [
    {
      id: 1,
      category_id: 1,
      title: 'Cardiac Arrest / CPR',
      title_sw: 'Moyo Kusimama / CPR',
      description: 'Person collapsed, not breathing',
      description_sw: 'Mtu ameanguka, hapumui',
      keywords: 'cpr,cardiac,arrest,unconscious,not breathing,heart attack,collapse',
      urgency_level: 'critical',
      is_critical: true,
      step_count: 4,
    },
    {
      id: 2,
      category_id: 3,
      title: 'Severe Bleeding',
      title_sw: 'Kuvuja Damu Sana',
      description: 'Heavy blood loss, deep wounds',
      description_sw: 'Kupoteza damu nyingi, kidonda kikubwa',
      keywords: 'bleeding,blood,cut,wound,severe bleeding,hemorrhage',
      urgency_level: 'critical',
      is_critical: true,
      step_count: 4,
    },
    {
      id: 3,
      category_id: 2,
      title: 'Choking',
      title_sw: 'Kupaliwa',
      description: 'Cannot breathe or speak',
      description_sw: 'Hawezi kupumua wala kuongea',
      keywords: 'choking,cannot breathe,throat,swallowed,airway blocked',
      urgency_level: 'critical',
      is_critical: true,
      step_count: 3,
    },
    {
      id: 4,
      category_id: 4,
      title: 'Severe Burn',
      title_sw: 'Kuungua Sana',
      description: 'Deep burn or covering large area',
      description_sw: 'Kuungua kwa kina au eneo kubwa',
      keywords: 'burn,fire,hot water,scald,blister,skin',
      urgency_level: 'high',
      is_critical: false,
      step_count: 3,
    },
    {
      id: 5,
      category_id: 5,
      title: 'Broken Arm',
      title_sw: 'Kuvunjika Mkono',
      description: 'Bone broken, pain, deformity',
      description_sw: 'Mfupa umevunjika, maumivu, ulemavu',
      keywords: 'fracture,broken,bone,arm,leg,pain,snap',
      urgency_level: 'medium',
      is_critical: false,
      step_count: 3,
    },
    {
      id: 6,
      category_id: 6,
      title: 'Snake Bite',
      title_sw: 'Kung\'atwa na Nyoka',
      description: 'Bitten by venomous snake',
      description_sw: 'Kung\'atwa na nyoka mwenye sumu',
      keywords: 'snake,bite,venom,poison,fang',
      urgency_level: 'high',
      is_critical: false,
      step_count: 4,
    }
  ],
  steps: [
    // Cardiac Arrest
    { scenario_id: 1, step_number: 1, instruction: 'Call emergency services and ask for an AED.', instruction_sw: 'Piga simu za dharura na uombe mashine ya AED.', duration_seconds: null, duration_label: null, urgency_level: 'critical' },
    { scenario_id: 1, step_number: 2, instruction: 'Place heel of one hand in center of chest, other hand on top. Interlock fingers.', instruction_sw: 'Weka kisigino cha mkono mmoja katikati ya kifua, mkono mwingine juu yake. Vingirisha vidole.', duration_seconds: null, duration_label: null, urgency_level: null },
    { scenario_id: 1, step_number: 3, instruction: 'Push hard and fast (100-120 per minute, 2 inches deep).', instruction_sw: 'Sukuma kwa nguvu na haraka (mara 100-120 kwa dakika, inchi 2 chini).', duration_seconds: 60, duration_label: 'Ongoing', urgency_level: 'critical' },
    { scenario_id: 1, step_number: 4, instruction: 'Continue until help arrives or the person wakes up.', instruction_sw: 'Endelea mpaka msaada ufike au mtu azinduke.', duration_seconds: null, duration_label: 'Ongoing', urgency_level: null },
    
    // Severe Bleeding
    { scenario_id: 2, step_number: 1, instruction: 'Apply direct pressure to wound with clean cloth or bandage.', instruction_sw: 'Kandamiza kidonda moja kwa moja kwa kitambaa safi au bendeji.', duration_seconds: 30, duration_label: '30s', urgency_level: 'critical' },
    { scenario_id: 2, step_number: 2, instruction: 'Elevate injured area above heart level if possible.', instruction_sw: 'Inua eneo lililojeruhiwa juu ya usawa wa moyo ikiwa inawezekana.', duration_seconds: 10, duration_label: '10s', urgency_level: null },
    { scenario_id: 2, step_number: 3, instruction: 'Do NOT remove cloth if blood soaks through - add more layers on top.', instruction_sw: 'USITOE kitambaa kama damu imepenya - ongeza matabaka mengine juu yake.', duration_seconds: null, duration_label: 'Ongoing', urgency_level: 'critical' },
    { scenario_id: 2, step_number: 4, instruction: 'Apply pressure bandage once bleeding slows down.', instruction_sw: 'Funga bendeji ya kukandamiza baada ya damu kupungua.', duration_seconds: null, duration_label: null, urgency_level: null },

    // Choking
    { scenario_id: 3, step_number: 1, instruction: 'Stand behind the person and lean them slightly forward.', instruction_sw: 'Simama nyuma ya mtu huyo na umwinamishe mbele kidogo.', duration_seconds: null, duration_label: null, urgency_level: null },
    { scenario_id: 3, step_number: 2, instruction: 'Give up to 5 sharp back blows between the shoulder blades.', instruction_sw: 'Piga mgongoni mpaka mara 5 katikati ya mabega.', duration_seconds: 10, duration_label: '10s', urgency_level: 'high' },
    { scenario_id: 3, step_number: 3, instruction: 'If choking continues, give up to 5 abdominal thrusts (Heimlich maneuver).', instruction_sw: 'Kama bado anapaliwa, mpe msukumo wa tumbo (Heimlich maneuver) mpaka mara 5.', duration_seconds: 15, duration_label: '15s', urgency_level: 'critical' },

    // Severe Burn
    { scenario_id: 4, step_number: 1, instruction: 'Remove person from the heat source safely.', instruction_sw: 'Mwondoe mtu kwenye chanzo cha moto kwa usalama.', duration_seconds: null, duration_label: null, urgency_level: 'high' },
    { scenario_id: 4, step_number: 2, instruction: 'Cool the burn with cool or lukewarm running water for 20 minutes.', instruction_sw: 'Poza eneo lililoungua na maji baridi yanayotiririka kwa dakika 20.', duration_seconds: 1200, duration_label: '20m', urgency_level: 'critical' },
    { scenario_id: 4, step_number: 3, instruction: 'Cover the burn loosely with cling film or a clean plastic bag.', instruction_sw: 'Funika eneo lililoungua polepole na mfuko wa nailoni au plastiki safi.', duration_seconds: null, duration_label: null, urgency_level: null },

    // Broken Arm
    { scenario_id: 5, step_number: 1, instruction: 'Keep the injured arm still. Do not try to straighten it.', instruction_sw: 'Shikilia mkono uliojeruhiwa usisogee. Usijaribu kuunyoosha.', duration_seconds: null, duration_label: null, urgency_level: null },
    { scenario_id: 5, step_number: 2, instruction: 'Support the arm with a sling made from cloth.', instruction_sw: 'Tegemeza mkono kwa kombeo iliyotengenezwa na kitambaa.', duration_seconds: null, duration_label: null, urgency_level: 'medium' },
    { scenario_id: 5, step_number: 3, instruction: 'Apply a cold pack wrapped in a cloth to reduce swelling.', instruction_sw: 'Weka pakiti ya baridi iliyofunikwa na kitambaa kupunguza uvimbe.', duration_seconds: null, duration_label: null, urgency_level: null },

    // Snake Bite
    { scenario_id: 6, step_number: 1, instruction: 'Keep the person calm and completely still to slow the spread of venom.', instruction_sw: 'Mtu abaki mtulivu na asisogee kabisa kupunguza kuenea kwa sumu.', duration_seconds: null, duration_label: null, urgency_level: 'high' },
    { scenario_id: 6, step_number: 2, instruction: 'Keep the bitten limb below the level of the heart.', instruction_sw: 'Weka kiungo kilichong\'atwa chini ya usawa wa moyo.', duration_seconds: null, duration_label: null, urgency_level: null },
    { scenario_id: 6, step_number: 3, instruction: 'Do NOT cut the bite, suck the venom, or apply a tourniquet.', instruction_sw: 'USIKATE kidonda, usinyonye sumu, wala usifunge kamba (tourniquet).', duration_seconds: null, duration_label: null, urgency_level: 'critical' },
    { scenario_id: 6, step_number: 4, instruction: 'Remove any tight clothing or jewelry near the bite before swelling starts.', instruction_sw: 'Ondoa nguo zozote za kubana au urembo karibu na kidonda kabla hakijavimba.', duration_seconds: null, duration_label: null, urgency_level: null },
  ],
  resources: [
    { scenario_id: 2, item: 'Sterile gauze / Bandage', alternative: 'Clean t-shirt, towel, or cloth' },
    { scenario_id: 4, item: 'Burn dressing', alternative: 'Cling film or clean plastic bag' },
    { scenario_id: 5, item: 'Medical sling', alternative: 'Triangular bandage or tied shirt sleeves' },
    { scenario_id: 5, item: 'Splint', alternative: 'Rolled up newspaper, umbrella, or stiff cardboard' }
  ]
};
