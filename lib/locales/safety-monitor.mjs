const keys = [
  'Safety Precheck Monitor', 'Refresh safety prechecks', 'Reading safety precheck logs',
  'No local safety precheck logs found', 'Local safety precheck logs are empty',
  'No safety precheck events in this time range', 'Safety precheck logs are available for this device only',
  'Could not read safety precheck logs', 'Log coverage is partial',
  'Input tokens (estimated from log length)', 'Skipped', 'Ran after parent failure', 'Attributable 429 errors',
  'Background safety prechecks may consume subscription quota. The logs cannot measure the actual quota share.',
  'Local logs cover all accounts and projects', 'Stage 2 calls', 'Stage 3 calls', 'Stage 3 share of calls',
  'Calls in the last 5 hours', 'Stage 1 trigger reasons', 'Unavailable'
];

const translations = {
  fr: [
    'Suivi des précontrôles de sécurité', 'Actualiser les précontrôles', 'Lecture des journaux de précontrôle',
    'Aucun journal local de précontrôle trouvé', 'Les journaux locaux de précontrôle sont vides',
    'Aucun précontrôle de sécurité sur cette période', 'Les journaux de précontrôle sont disponibles uniquement sur cet appareil',
    'Impossible de lire les journaux de précontrôle', 'La couverture des journaux est partielle',
    'Jetons en entrée (estimation selon la longueur du journal)', 'Ignorés', 'Exécutés après un échec du parent', 'Erreurs 429 attribuables',
    'Les précontrôles de sécurité en arrière-plan peuvent consommer le quota de l’abonnement. Les journaux ne mesurent pas la part réelle du quota.',
    'Les journaux locaux couvrent tous les comptes et projets', 'Appels de phase 2', 'Appels de phase 3', 'Part des appels de phase 3',
    'Appels des 5 dernières heures', 'Motifs de déclenchement en phase 1', 'Indisponible'
  ],
  ja: [
    '安全事前チェックモニター', '安全事前チェックを更新', '安全事前チェックのログを読み込み中',
    'ローカルの安全事前チェックログが見つかりません', 'ローカルの安全事前チェックログは空です',
    'この期間に安全事前チェックのイベントはありません', '安全事前チェックログはこの端末でのみ利用できます',
    '安全事前チェックログを読み込めませんでした', 'ログは一部のみ取得できました',
    '入力トークン数（ログの長さから推定）', 'スキップ', '親の失敗後に実行', '関連する 429 エラー',
    'バックグラウンドの安全事前チェックはサブスクリプションの利用枠を消費することがあります。実際の消費割合はログから測定できません。',
    'ローカルログには全アカウントとプロジェクトが含まれます', '第2段階の呼び出し', '第3段階の呼び出し', '第3段階の呼び出し割合',
    '過去5時間の呼び出し', '第1段階の発動理由', 'データなし'
  ],
  ko: [
    '안전 사전 검사 모니터', '안전 사전 검사 새로고침', '안전 사전 검사 로그를 읽는 중',
    '로컬 안전 사전 검사 로그를 찾을 수 없습니다', '로컬 안전 사전 검사 로그가 비어 있습니다',
    '이 기간에 안전 사전 검사 이벤트가 없습니다', '안전 사전 검사 로그는 이 기기에서만 볼 수 있습니다',
    '안전 사전 검사 로그를 읽을 수 없습니다', '일부 로그만 집계할 수 있습니다',
    '입력 토큰 (로그 길이로 추정)', '건너뜀', '상위 단계 실패 후 실행', '관련 429 오류',
    '백그라운드 안전 사전 검사가 구독 할당량을 소모할 수 있습니다. 실제 할당량 비중은 로그에서 측정할 수 없습니다.',
    '로컬 로그에는 모든 계정과 프로젝트가 포함됩니다', '2단계 호출', '3단계 호출', '3단계 호출 비율',
    '최근 5시간 호출', '1단계 검사 발동 사유', '데이터 없음'
  ],
  de: [
    'Monitor für Sicherheitsvorprüfungen', 'Sicherheitsvorprüfungen aktualisieren', 'Protokolle der Sicherheitsvorprüfungen werden gelesen',
    'Keine lokalen Protokolle zu Sicherheitsvorprüfungen gefunden', 'Die lokalen Protokolle zu Sicherheitsvorprüfungen sind leer',
    'Keine Ereignisse zu Sicherheitsvorprüfungen in diesem Zeitraum', 'Protokolle zu Sicherheitsvorprüfungen sind nur auf diesem Gerät verfügbar',
    'Protokolle zu Sicherheitsvorprüfungen konnten nicht gelesen werden', 'Die Protokolle sind nur teilweise verfügbar',
    'Eingabetoken (aus der Protokolllänge geschätzt)', 'Übersprungen', 'Nach Fehler in der übergeordneten Stufe ausgeführt', 'Zugeordnete 429-Fehler',
    'Sicherheitsvorprüfungen im Hintergrund können das Abonnementkontingent belasten. Der tatsächliche Kontingentanteil ist anhand der Protokolle nicht messbar.',
    'Lokale Protokolle erfassen alle Konten und Projekte', 'Aufrufe in Stufe 2', 'Aufrufe in Stufe 3', 'Anteil der Aufrufe in Stufe 3',
    'Aufrufe in den letzten 5 Stunden', 'Auslösegründe für Stufe 1', 'Nicht verfügbar'
  ],
  es: [
    'Monitor de comprobaciones previas de seguridad', 'Actualizar comprobaciones previas', 'Leyendo registros de comprobaciones previas',
    'No se encontraron registros locales de comprobaciones previas', 'Los registros locales de comprobaciones previas están vacíos',
    'No hay eventos de comprobaciones previas en este intervalo', 'Los registros de comprobaciones previas solo están disponibles en este dispositivo',
    'No se pudieron leer los registros de comprobaciones previas', 'La cobertura de los registros es parcial',
    'Tokens de entrada (estimados por la longitud del registro)', 'Omitidas', 'Ejecutadas tras un fallo en la etapa anterior', 'Errores 429 atribuibles',
    'Las comprobaciones previas de seguridad en segundo plano pueden consumir cuota de la suscripción. Los registros no permiten medir la proporción real de cuota.',
    'Los registros locales abarcan todas las cuentas y proyectos', 'Llamadas de la etapa 2', 'Llamadas de la etapa 3', 'Proporción de llamadas de la etapa 3',
    'Llamadas en las últimas 5 horas', 'Motivos de activación en la etapa 1', 'No disponible'
  ],
  ru: [
    'Монитор предварительных проверок безопасности', 'Обновить предварительные проверки', 'Чтение журналов предварительных проверок',
    'Локальные журналы предварительных проверок не найдены', 'Локальные журналы предварительных проверок пусты',
    'За этот период событий предварительной проверки нет', 'Журналы предварительных проверок доступны только для этого устройства',
    'Не удалось прочитать журналы предварительных проверок', 'Доступна только часть журналов',
    'Входные токены (оценка по длине записи)', 'Пропущено', 'Запущено после сбоя родительской проверки', 'Связанные ошибки 429',
    'Фоновые предварительные проверки безопасности могут расходовать лимит подписки. Фактическую долю расхода нельзя измерить по журналам.',
    'Локальные журналы охватывают все аккаунты и проекты', 'Вызовы этапа 2', 'Вызовы этапа 3', 'Доля вызовов этапа 3',
    'Вызовы за последние 5 часов', 'Причины срабатывания на этапе 1', 'Нет данных'
  ],
  vi: [
    'Theo dõi kiểm tra an toàn sơ bộ', 'Làm mới kiểm tra an toàn sơ bộ', 'Đang đọc nhật ký kiểm tra an toàn sơ bộ',
    'Không tìm thấy nhật ký kiểm tra an toàn sơ bộ trên thiết bị', 'Nhật ký kiểm tra an toàn sơ bộ trên thiết bị đang trống',
    'Không có sự kiện kiểm tra an toàn sơ bộ trong khoảng thời gian này', 'Nhật ký kiểm tra an toàn sơ bộ chỉ có trên thiết bị này',
    'Không thể đọc nhật ký kiểm tra an toàn sơ bộ', 'Chỉ có một phần nhật ký',
    'Token đầu vào (ước tính theo độ dài nhật ký)', 'Đã bỏ qua', 'Chạy sau khi bước trước thất bại', 'Lỗi 429 liên quan',
    'Kiểm tra an toàn sơ bộ chạy nền có thể dùng hạn mức gói thuê bao. Nhật ký không đo được tỷ lệ hạn mức thực tế.',
    'Nhật ký trên thiết bị bao gồm mọi tài khoản và dự án', 'Lượt gọi giai đoạn 2', 'Lượt gọi giai đoạn 3', 'Tỷ lệ lượt gọi giai đoạn 3',
    'Lượt gọi trong 5 giờ qua', 'Lý do kích hoạt giai đoạn 1', 'Không có dữ liệu'
  ],
  'pt-BR': [
    'Monitor de verificações prévias de segurança', 'Atualizar verificações prévias', 'Lendo registros de verificações prévias',
    'Nenhum registro local de verificações prévias foi encontrado', 'Os registros locais de verificações prévias estão vazios',
    'Nenhum evento de verificação prévia neste período', 'Os registros de verificações prévias estão disponíveis apenas neste dispositivo',
    'Não foi possível ler os registros de verificações prévias', 'A cobertura dos registros é parcial',
    'Tokens de entrada (estimados pelo tamanho do registro)', 'Ignoradas', 'Executadas após falha da etapa anterior', 'Erros 429 atribuíveis',
    'Verificações prévias de segurança em segundo plano podem consumir a cota da assinatura. Os registros não medem a proporção real da cota.',
    'Os registros locais abrangem todas as contas e projetos', 'Chamadas da etapa 2', 'Chamadas da etapa 3', 'Proporção de chamadas da etapa 3',
    'Chamadas nas últimas 5 horas', 'Motivos de acionamento na etapa 1', 'Indisponível'
  ],
  tr: [
    'Güvenlik ön denetimi izleyicisi', 'Güvenlik ön denetimlerini yenile', 'Güvenlik ön denetimi günlükleri okunuyor',
    'Yerel güvenlik ön denetimi günlüğü bulunamadı', 'Yerel güvenlik ön denetimi günlükleri boş',
    'Bu zaman aralığında güvenlik ön denetimi olayı yok', 'Güvenlik ön denetimi günlükleri yalnızca bu cihaz için kullanılabilir',
    'Güvenlik ön denetimi günlükleri okunamadı', 'Günlüklerin yalnızca bir kısmı kullanılabilir',
    'Girdi token sayısı (günlük uzunluğundan tahmin)', 'Atlandı', 'Üst aşama başarısız olduktan sonra çalıştı', 'İlişkili 429 hataları',
    'Arka plandaki güvenlik ön denetimleri abonelik kotasını tüketebilir. Gerçek kota payı günlüklerle ölçülemez.',
    'Yerel günlükler bütün hesapları ve projeleri kapsar', '2. aşama çağrıları', '3. aşama çağrıları', '3. aşama çağrılarının payı',
    'Son 5 saatteki çağrılar', '1. aşamanın tetiklenme nedenleri', 'Veri yok'
  ],
  th: [
    'ตัวติดตามการตรวจสอบความปลอดภัยล่วงหน้า', 'รีเฟรชการตรวจสอบความปลอดภัยล่วงหน้า', 'กำลังอ่านบันทึกการตรวจสอบความปลอดภัยล่วงหน้า',
    'ไม่พบบันทึกการตรวจสอบความปลอดภัยล่วงหน้าในอุปกรณ์', 'บันทึกการตรวจสอบความปลอดภัยล่วงหน้าในอุปกรณ์ว่างเปล่า',
    'ไม่มีเหตุการณ์ตรวจสอบความปลอดภัยล่วงหน้าในช่วงเวลานี้', 'ดูบันทึกการตรวจสอบความปลอดภัยล่วงหน้าได้เฉพาะในอุปกรณ์นี้',
    'อ่านบันทึกการตรวจสอบความปลอดภัยล่วงหน้าไม่ได้', 'มีบันทึกให้ใช้เพียงบางส่วน',
    'โทเค็นอินพุต (ประมาณจากความยาวของบันทึก)', 'ข้าม', 'ทำงานหลังขั้นก่อนหน้าล้มเหลว', 'ข้อผิดพลาด 429 ที่เกี่ยวข้อง',
    'การตรวจสอบความปลอดภัยล่วงหน้าเบื้องหลังอาจใช้โควตาการสมัครสมาชิก บันทึกไม่สามารถวัดสัดส่วนโควตาที่ใช้จริงได้',
    'บันทึกในอุปกรณ์ครอบคลุมทุกบัญชีและทุกโปรเจกต์', 'การเรียกในขั้นที่ 2', 'การเรียกในขั้นที่ 3', 'สัดส่วนการเรียกในขั้นที่ 3',
    'การเรียกในช่วง 5 ชั่วโมงที่ผ่านมา', 'สาเหตุที่เริ่มทำงานในขั้นที่ 1', 'ไม่มีข้อมูล'
  ]
};

const cardKeys = ["Monitors Antigravity’s hidden background safety-check model calls (sir_flash_lite / review LLM). These calls are hidden from chat and may use account quota.","Antigravity resets language_server.log on restart.","Safety precheck data available","Safety prechecks unavailable"];
const cardTranslations = {
  fr: ['Suit les appels cachés aux modèles de contrôle de sécurité en arrière-plan d’Antigravity (sir_flash_lite / modèle de révision). Ils sont absents du chat et peuvent consommer le quota du compte.', 'Antigravity réinitialise language_server.log au redémarrage.', 'Données disponibles', 'Données indisponibles'],
  ja: ['Antigravity がバックグラウンドで行う安全チェックモデルの呼び出し（sir_flash_lite / 再審査 LLM）を監視します。チャットには表示されず、アカウントの利用枠を消費することがあります。', 'Antigravity の再起動で language_server.log がリセットされます。', 'データあり', 'データなし'],
  ko: ['Antigravity가 백그라운드에서 실행하는 숨겨진 안전 검사 모델 호출(sir_flash_lite / 검토 LLM)을 추적합니다. 채팅에 표시되지 않으며 계정 할당량을 사용할 수 있습니다.', 'Antigravity는 재시작 시 language_server.log를 초기화합니다.', '데이터 있음', '데이터 없음'],
  de: ['Überwacht die verborgenen Aufrufe von Sicherheitsprüfmodellen im Hintergrund von Antigravity (sir_flash_lite / Prüfmodell). Sie erscheinen nicht im Chat und können das Kontingent des Kontos belasten.', 'Antigravity setzt language_server.log beim Neustart zurück.', 'Daten verfügbar', 'Daten nicht verfügbar'],
  es: ['Supervisa las llamadas ocultas a los modelos de comprobación de seguridad en segundo plano de Antigravity (sir_flash_lite / modelo de revisión). No aparecen en el chat y pueden consumir cuota de la cuenta.', 'Antigravity reinicia language_server.log al volver a arrancar.', 'Datos disponibles', 'Datos no disponibles'],
  ru: ['Отслеживает скрытые фоновые вызовы моделей проверки безопасности Antigravity (sir_flash_lite / модель повторной проверки). Они не отображаются в чате и могут расходовать лимит аккаунта.', 'При перезапуске Antigravity сбрасывает language_server.log.', 'Данные доступны', 'Данные недоступны'],
  vi: ['Theo dõi các lượt gọi mô hình kiểm tra an toàn chạy nền của Antigravity (sir_flash_lite / LLM đánh giá lại). Các lượt gọi này ẩn khỏi cuộc trò chuyện và có thể dùng hạn mức tài khoản.', 'Antigravity đặt lại language_server.log khi khởi động lại.', 'Có dữ liệu', 'Không có dữ liệu'],
  'pt-BR': ['Monitora chamadas ocultas aos modelos de segurança em segundo plano do Antigravity (sir_flash_lite / modelo de revisão). Elas não aparecem no chat e podem consumir a cota da conta.', 'O Antigravity redefine language_server.log ao reiniciar.', 'Dados disponíveis', 'Dados indisponíveis'],
  tr: ['Antigravity’nin arka plandaki gizli güvenlik denetimi modeli çağrılarını (sir_flash_lite / inceleme modeli) izler. Bu çağrılar sohbette görünmez ve hesap kotasını tüketebilir.', 'Antigravity yeniden başlatıldığında language_server.log sıfırlanır.', 'Veri var', 'Veri yok'],
  th: ['ติดตามการเรียกโมเดลตรวจสอบความปลอดภัยเบื้องหลังของ Antigravity (sir_flash_lite / โมเดลตรวจทาน) ที่ไม่แสดงในแชทและอาจใช้โควตาบัญชี', 'Antigravity รีเซ็ต language_server.log เมื่อเริ่มใหม่', 'มีข้อมูล', 'ไม่มีข้อมูล']
};

export function safetyMonitorUiEntries(language) {
  const values = [...(translations[language] || []), ...(cardTranslations[language] || [])];
  if (!values.length) return {};
  return Object.fromEntries([...keys, ...cardKeys].map((key, index) => [key, values[index]]));
}
