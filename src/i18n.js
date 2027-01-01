/* Offline interface localization. Catalog data, identifiers and calculations are not translated. */
(()=>{
'use strict';
const locales=['en','fa','fr','de','es','zh-CN'];
const rows=`Language|زبان|Langue|Sprache|Idioma|语言
Engineering workspace|محیط کار مهندسی|Espace de travail|Technischer Arbeitsbereich|Espacio de ingeniería|工程工作区
Mechanical Engineering|مهندسی مکانیک|Génie mécanique|Maschinenbau|Ingeniería mecánica|机械工程
Offline workspace|محیط کار آفلاین|Espace hors ligne|Offline-Arbeitsbereich|Espacio sin conexión|离线工作区
Catalog explorer|جستجوی کاتالوگ|Explorateur de catalogue|Katalogsuche|Explorador de catálogos|目录查询
Cross-brand comparison|مقایسه بین برندها|Comparaison multimarque|Herstellervergleich|Comparación entre marcas|跨品牌比较
Rating life & load|عمر نامی و بار|Durée nominale et charge|Nennlebensdauer und Last|Vida nominal y carga|额定寿命与载荷
Variable duty cycle|چرخه کاری متغیر|Cycle de service variable|Veränderliches Lastkollektiv|Ciclo de trabajo variable|变工况循环
Candidate screening|غربالگری گزینه‌ها|Présélection|Vorauswahl|Preselección|候选筛选
Failure frequencies|فرکانس‌های عیب|Fréquences de défaut|Schadensfrequenzen|Frecuencias de defecto|故障频率
Lubrication|روانکاری|Lubrification|Schmierung|Lubricación|润滑
Catalog management|مدیریت کاتالوگ|Gestion du catalogue|Katalogverwaltung|Gestión de catálogos|目录管理
Methods & references|روش‌ها و منابع|Méthodes et références|Methoden und Quellen|Métodos y referencias|方法与参考资料
Print / Save PDF|چاپ / ذخیره PDF|Imprimer / Enregistrer PDF|Drucken / PDF speichern|Imprimir / Guardar PDF|打印 / 保存 PDF
BEARING DATABASE|پایگاه داده یاتاقان‌ها|BASE DE ROULEMENTS|WÄLZLAGERDATENBANK|BASE DE RODAMIENTOS|轴承数据库
CATALOG ANALYSIS|تحلیل کاتالوگ|ANALYSE DU CATALOGUE|KATALOGANALYSE|ANÁLISIS DE CATÁLOGOS|目录分析
FATIGUE & STATIC CAPACITY|خستگی و ظرفیت استاتیکی|FATIGUE ET CAPACITÉ STATIQUE|ERMÜDUNG UND STATISCHE TRAGFÄHIGKEIT|FATIGA Y CAPACIDAD ESTÁTICA|疲劳与静承载能力
OPERATING PROFILE|پروفایل کاری|PROFIL DE SERVICE|BETRIEBSPROFIL|PERFIL OPERATIVO|运行工况
DESIGN SCREENING|غربالگری طراحی|PRÉSÉLECTION DE CONCEPTION|KONSTRUKTIVE VORAUSWAHL|PRESELECCIÓN DE DISEÑO|设计筛选
CONDITION MONITORING|پایش وضعیت|SURVEILLANCE D’ÉTAT|ZUSTANDSÜBERWACHUNG|MONITORIZACIÓN DE ESTADO|状态监测
MAINTENANCE ENGINEERING|مهندسی نگهداری|INGÉNIERIE DE MAINTENANCE|INSTANDHALTUNGSTECHNIK|INGENIERÍA DE MANTENIMIENTO|维护工程
DATA GOVERNANCE|مدیریت داده‌ها|GOUVERNANCE DES DONNÉES|DATENVERWALTUNG|GOBERNANZA DE DATOS|数据治理
TECHNICAL DOCUMENTATION|مستندات فنی|DOCUMENTATION TECHNIQUE|TECHNISCHE DOKUMENTATION|DOCUMENTACIÓN TÉCNICA|技术文档
+ Import catalog|+ وارد کردن کاتالوگ|+ Importer un catalogue|+ Katalog importieren|+ Importar catálogo|+ 导入目录
Catalog records|رکوردهای کاتالوگ|Enregistrements|Katalogeinträge|Registros del catálogo|目录记录
Manufacturers|سازندگان|Fabricants|Hersteller|Fabricantes|制造商
Bearing families|خانواده‌های یاتاقان|Familles de roulements|Lagerbauarten|Familias de rodamientos|轴承类型
Locally available|در دسترس محلی|Disponibles localement|Lokal verfügbar|Disponibles localmente|本地可用
Independent brand data|داده‌های مستقل برندها|Données par fabricant|Herstellerbezogene Daten|Datos por fabricante|独立品牌数据
Loaded into workspace|بارگذاری‌شده در محیط کار|Chargées dans l’espace|Im Arbeitsbereich geladen|Cargadas en el espacio|已载入工作区
Search and filter|جستجو و فیلتر|Rechercher et filtrer|Suchen und filtern|Buscar y filtrar|搜索与筛选
Export results CSV|خروجی CSV نتایج|Exporter les résultats CSV|Ergebnisse als CSV exportieren|Exportar resultados CSV|导出结果 CSV
Designation|کد فنی|Désignation|Bezeichnung|Designación|型号
Manufacturer|سازنده|Fabricant|Hersteller|Fabricante|制造商
Family|خانواده|Famille|Bauart|Familia|类型
Brand|برند|Marque|Marke|Marca|品牌
Bore d (mm)|قطر داخلی d (mm)|Alésage d (mm)|Bohrung d (mm)|Diámetro interior d (mm)|内径 d (mm)
All manufacturers|همه سازندگان|Tous les fabricants|Alle Hersteller|Todos los fabricantes|所有制造商
All families|همه خانواده‌ها|Toutes les familles|Alle Bauarten|Todas las familias|所有类型
All eligible families|همه خانواده‌های مجاز|Toutes les familles admissibles|Alle geeigneten Bauarten|Todas las familias admisibles|所有适用类型
All|همه|Tous|Alle|Todos|全部
Any|دلخواه|Quelconque|Beliebig|Cualquiera|任意
Previous|قبلی|Précédent|Zurück|Anterior|上一页
Next|بعدی|Suivant|Weiter|Siguiente|下一页
View|مشاهده|Voir|Anzeigen|Ver|查看
Bearing details|جزئیات یاتاقان|Détails du roulement|Lagerdetails|Detalles del rodamiento|轴承详情
Find dimensional matches|یافتن ابعاد مطابق|Rechercher les dimensions identiques|Maßgleiche Lager suchen|Buscar coincidencias dimensionales|查找相同尺寸
Choose catalog bearing|انتخاب از کاتالوگ|Choisir un roulement du catalogue|Kataloglager auswählen|Elegir rodamiento del catálogo|选择目录轴承
Operating inputs|ورودی‌های کاری|Paramètres de service|Betriebsdaten|Datos de operación|运行输入
Calculate life|محاسبه عمر|Calculer la durée de vie|Lebensdauer berechnen|Calcular vida|计算寿命
Equivalent load helper|محاسبه بار معادل|Calcul de charge équivalente|Äquivalente Belastung|Cálculo de carga equivalente|当量载荷计算
Apply radial floor to P₀|اعمال حداقل بار شعاعی بر P₀|Appliquer le minimum radial à P₀|Radiale Untergrenze für P₀ anwenden|Aplicar mínimo radial a P₀|对 P₀ 应用径向下限
Transfer P and P₀|انتقال P و P₀|Transférer P et P₀|P und P₀ übernehmen|Transferir P y P₀|传递 P 和 P₀
Calculation results|نتایج محاسبات|Résultats du calcul|Berechnungsergebnisse|Resultados del cálculo|计算结果
Duration (h)|مدت (h)|Durée (h)|Dauer (h)|Duración (h)|时长 (h)
Speed (rpm)|سرعت (rpm)|Vitesse (rpm)|Drehzahl (rpm)|Velocidad (rpm)|转速 (rpm)
+ Segment|+ بخش کاری|+ Segment|+ Abschnitt|+ Segmento|+ 工况段
Evaluate duty cycle|ارزیابی چرخه کاری|Évaluer le cycle|Lastkollektiv auswerten|Evaluar ciclo de trabajo|评估工况循环
Remove|حذف|Supprimer|Entfernen|Eliminar|移除
Screen catalog|غربالگری کاتالوگ|Filtrer le catalogue|Katalog vorauswählen|Filtrar catálogo|筛选目录
Include candidates with unknown applicable speed limit|شامل گزینه‌های بدون حد سرعت مشخص|Inclure les candidats sans limite de vitesse connue|Lager mit unbekannter Drehzahlgrenze einbeziehen|Incluir candidatos sin límite de velocidad conocido|包含适用极限转速未知的候选项
Internal geometry|هندسه داخلی|Géométrie interne|Innengeometrie|Geometría interna|内部几何
Calculate frequencies|محاسبه فرکانس‌ها|Calculer les fréquences|Frequenzen berechnen|Calcular frecuencias|计算频率
Frequency signatures|مشخصه‌های فرکانسی|Signatures fréquentielles|Frequenzsignaturen|Firmas de frecuencia|频率特征
Export harmonics CSV|خروجی CSV هارمونیک‌ها|Exporter les harmoniques CSV|Harmonische als CSV exportieren|Exportar armónicos CSV|导出谐波 CSV
Operating parameters|پارامترهای کاری|Paramètres de service|Betriebsparameter|Parámetros de operación|运行参数
Calculate|محاسبه|Calculer|Berechnen|Calcular|计算
Results|نتایج|Résultats|Ergebnisse|Resultados|结果
Import data|وارد کردن داده‌ها|Importer des données|Daten importieren|Importar datos|导入数据
Default manufacturer (if CSV has no brand)|سازنده پیش‌فرض (در صورت نبود برند در CSV)|Fabricant par défaut (si absent du CSV)|Standardhersteller (falls im CSV nicht vorhanden)|Fabricante predeterminado (si no figura en CSV)|默认制造商（CSV 无品牌时）
CSV file|فایل CSV|Fichier CSV|CSV-Datei|Archivo CSV|CSV 文件
Validate & import|اعتبارسنجی و ورود|Valider et importer|Prüfen und importieren|Validar e importar|验证并导入
Download CSV template|دریافت الگوی CSV|Télécharger le modèle CSV|CSV-Vorlage herunterladen|Descargar plantilla CSV|下载 CSV 模板
Workspace data|داده‌های محیط کار|Données de l’espace|Arbeitsbereichsdaten|Datos del espacio|工作区数据
Export all records|خروجی همه رکوردها|Exporter tous les enregistrements|Alle Einträge exportieren|Exportar todos los registros|导出全部记录
Remove imported records|حذف رکوردهای واردشده|Supprimer les données importées|Importierte Einträge entfernen|Eliminar registros importados|删除导入记录
Calculation basis|مبنای محاسبات|Base de calcul|Berechnungsgrundlage|Base de cálculo|计算依据
Calculation standards|استانداردهای محاسبات|Normes de calcul|Berechnungsnormen|Normas de cálculo|计算标准
Scope and attribution|دامنه کاربرد و انتساب|Périmètre et attribution|Anwendungsbereich und Quellenangaben|Alcance y atribución|适用范围与归属
Use in life|استفاده در محاسبه عمر|Utiliser pour la durée de vie|Für Lebensdauer übernehmen|Usar en cálculo de vida|用于寿命计算
Compare dimensions|مقایسه ابعاد|Comparer les dimensions|Abmessungen vergleichen|Comparar dimensiones|比较尺寸
Use dimensions|استفاده از ابعاد|Utiliser les dimensions|Abmessungen übernehmen|Usar dimensiones|使用尺寸
Source|منبع|Source|Quelle|Fuente|来源
Bore d|قطر داخلی d|Alésage d|Bohrung d|Diámetro interior d|内径 d
Outside D|قطر خارجی D|Diamètre extérieur D|Außendurchmesser D|Diámetro exterior D|外径 D
Width B / T|عرض B / T|Largeur B / T|Breite B / T|Anchura B / T|宽度 B / T
Dynamic C|ظرفیت دینامیکی C|Charge dynamique C|Dynamische Tragzahl C|Capacidad dinámica C|动额定载荷 C
Static C₀|ظرفیت استاتیکی C₀|Charge statique C₀|Statische Tragzahl C₀|Capacidad estática C₀|静额定载荷 C₀
Fatigue limit|حد خستگی|Limite de fatigue|Ermüdungsgrenze|Límite de fatiga|疲劳极限
Limiting speed|سرعت حدی|Vitesse limite|Grenzdrehzahl|Velocidad límite|极限转速
Reference speed|سرعت مرجع|Vitesse de référence|Referenzdrehzahl|Velocidad de referencia|参考转速
Grease speed|سرعت با گریس|Vitesse avec graisse|Drehzahl bei Fettschmierung|Velocidad con grasa|脂润滑转速
Oil speed|سرعت با روغن|Vitesse avec huile|Drehzahl bei Ölschmierung|Velocidad con aceite|油润滑转速
Mass|جرم|Masse|Masse|Masa|质量
Bearing type|نوع یاتاقان|Type de roulement|Lagerart|Tipo de rodamiento|轴承种类
Ball bearing (p = 3)|بلبرینگ (p = 3)|Roulement à billes (p = 3)|Kugellager (p = 3)|Rodamiento de bolas (p = 3)|球轴承 (p = 3)
Roller bearing (p = 10/3)|رولبرینگ (p = 10/3)|Roulement à rouleaux (p = 10/3)|Rollenlager (p = 10/3)|Rodamiento de rodillos (p = 10/3)|滚子轴承 (p = 10/3)
Grease (or general limit)|گریس (یا حد عمومی)|Graisse (ou limite générale)|Fett (oder allgemeine Grenze)|Grasa (o límite general)|脂润滑（或通用极限）
Oil (or general limit)|روغن (یا حد عمومی)|Huile (ou limite générale)|Öl (oder allgemeine Grenze)|Aceite (o límite general)|油润滑（或通用极限）
General catalog limit only|فقط حد عمومی کاتالوگ|Limite générale du catalogue|Nur allgemeine Kataloggrenze|Solo límite general del catálogo|仅目录通用极限
Lubrication speed basis|مبنای سرعت روانکاری|Base de vitesse de lubrification|Drehzahlbasis der Schmierung|Base de velocidad de lubricación|润滑转速依据
Speed basis|مبنای سرعت|Base de vitesse|Drehzahlbasis|Base de velocidad|转速依据
Dynamic rating C (kN)|ظرفیت دینامیکی C (kN)|Charge dynamique C (kN)|Dynamische Tragzahl C (kN)|Capacidad dinámica C (kN)|动额定载荷 C (kN)
Static rating C₀ (kN)|ظرفیت استاتیکی C₀ (kN)|Charge statique C₀ (kN)|Statische Tragzahl C₀ (kN)|Capacidad estática C₀ (kN)|静额定载荷 C₀ (kN)
Equivalent dynamic P (kN)|بار دینامیکی معادل P (kN)|Charge dynamique équivalente P (kN)|Äquivalente dynamische Last P (kN)|Carga dinámica equivalente P (kN)|当量动载荷 P (kN)
Equivalent static P₀ (kN)|بار استاتیکی معادل P₀ (kN)|Charge statique équivalente P₀ (kN)|Äquivalente statische Last P₀ (kN)|Carga estática equivalente P₀ (kN)|当量静载荷 P₀ (kN)
Target basic life (h)|عمر پایه هدف (h)|Durée nominale cible (h)|Nennlebensdauer Soll (h)|Vida nominal objetivo (h)|目标基本寿命 (h)
Target basic elapsed life (h)|عمر سپری‌شده هدف (h)|Durée écoulée cible (h)|Ziel-Gesamtlebensdauer (h)|Vida transcurrida objetivo (h)|目标累计寿命 (h)
Minimum static safety|حداقل ایمنی استاتیکی|Sécurité statique minimale|Minimale statische Sicherheit|Seguridad estática mínima|最小静安全系数
Reliability factor a₁|ضریب قابلیت اطمینان a₁|Facteur de fiabilité a₁|Zuverlässigkeitsfaktor a₁|Factor de fiabilidad a₁|可靠性系数 a₁
Life adjustment aISO|ضریب اصلاح عمر aISO|Facteur de correction aISO|Lebensdauerbeiwert aISO|Factor de ajuste aISO|寿命修正系数 aISO
Radial load Fr (kN)|بار شعاعی Fr (kN)|Charge radiale Fr (kN)|Radiallast Fr (kN)|Carga radial Fr (kN)|径向载荷 Fr (kN)
Axial load Fa (kN)|بار محوری Fa (kN)|Charge axiale Fa (kN)|Axiallast Fa (kN)|Carga axial Fa (kN)|轴向载荷 Fa (kN)
Dynamic factor X|ضریب دینامیکی X|Facteur dynamique X|Dynamischer Faktor X|Factor dinámico X|动载系数 X
Dynamic factor Y|ضریب دینامیکی Y|Facteur dynamique Y|Dynamischer Faktor Y|Factor dinámico Y|动载系数 Y
Static factor X₀|ضریب استاتیکی X₀|Facteur statique X₀|Statischer Faktor X₀|Factor estático X₀|静载系数 X₀
Static factor Y₀|ضریب استاتیکی Y₀|Facteur statique Y₀|Statischer Faktor Y₀|Factor estático Y₀|静载系数 Y₀
Outer diameter D (mm)|قطر خارجی D (mm)|Diamètre extérieur D (mm)|Außendurchmesser D (mm)|Diámetro exterior D (mm)|外径 D (mm)
Outside diameter D (mm)|قطر خارجی D (mm)|Diamètre extérieur D (mm)|Außendurchmesser D (mm)|Diámetro exterior D (mm)|外径 D (mm)
Width B/T (mm)|عرض B/T (mm)|Largeur B/T (mm)|Breite B/T (mm)|Anchura B/T (mm)|宽度 B/T (mm)
Width B (mm)|عرض B (mm)|Largeur B (mm)|Breite B (mm)|Anchura B (mm)|宽度 B (mm)
Maximum OD (mm)|حداکثر قطر خارجی (mm)|Diamètre extérieur maximal (mm)|Max. Außendurchmesser (mm)|Diámetro exterior máximo (mm)|最大外径 (mm)
Maximum width (mm)|حداکثر عرض (mm)|Largeur maximale (mm)|Max. Breite (mm)|Anchura máxima (mm)|最大宽度 (mm)
Dynamic P (kN)|بار دینامیکی P (kN)|Charge dynamique P (kN)|Dynamische Last P (kN)|Carga dinámica P (kN)|动载荷 P (kN)
Static P₀ (kN)|بار استاتیکی P₀ (kN)|Charge statique P₀ (kN)|Statische Last P₀ (kN)|Carga estática P₀ (kN)|静载荷 P₀ (kN)
Shaft speed (rpm)|سرعت شفت (rpm)|Vitesse de l’arbre (rpm)|Wellendrehzahl (rpm)|Velocidad del eje (rpm)|轴转速 (rpm)
Rolling elements per row|تعداد اجزای غلتشی در هر ردیف|Éléments roulants par rangée|Wälzkörper pro Reihe|Elementos rodantes por hilera|每列滚动体数量
Element diameter (mm)|قطر جزء غلتشی (mm)|Diamètre de l’élément (mm)|Wälzkörperdurchmesser (mm)|Diámetro del elemento (mm)|滚动体直径 (mm)
Pitch diameter (mm)|قطر گام (mm)|Diamètre primitif (mm)|Teilkreisdurchmesser (mm)|Diámetro primitivo (mm)|节圆直径 (mm)
Contact angle (degrees)|زاویه تماس (درجه)|Angle de contact (degrés)|Druckwinkel (Grad)|Ángulo de contacto (grados)|接触角（度）
Harmonics (1–10)|هارمونیک‌ها (1–10)|Harmoniques (1–10)|Harmonische (1–10)|Armónicos (1–10)|谐波 (1–10)
Operating viscosity (mm²/s)|ویسکوزیته کاری (mm²/s)|Viscosité en service (mm²/s)|Betriebsviskosität (mm²/s)|Viscosidad de servicio (mm²/s)|工作黏度 (mm²/s)
Required viscosity (mm²/s)|ویسکوزیته لازم (mm²/s)|Viscosité requise (mm²/s)|Erforderliche Viskosität (mm²/s)|Viscosidad requerida (mm²/s)|所需黏度 (mm²/s)
Basic rating life L₁₀|عمر نامی پایه L₁₀|Durée nominale L₁₀|Nominelle Lebensdauer L₁₀|Vida nominal básica L₁₀|基本额定寿命 L₁₀
Basic rating life|عمر نامی پایه|Durée nominale de base|Nominelle Lebensdauer|Vida nominal básica|基本额定寿命
Modified rating life|عمر نامی اصلاح‌شده|Durée nominale corrigée|Erweiterte Lebensdauer|Vida nominal modificada|修正额定寿命
Static safety s₀|ایمنی استاتیکی s₀|Sécurité statique s₀|Statische Sicherheit s₀|Seguridad estática s₀|静安全系数 s₀
Required C|ظرفیت لازم C|C requis|Erforderliches C|C requerido|所需 C
Required C₀|ظرفیت لازم C₀|C₀ requis|Erforderliches C₀|C₀ requerido|所需 C₀
Equivalent dynamic load|بار دینامیکی معادل|Charge dynamique équivalente|Äquivalente dynamische Last|Carga dinámica equivalente|当量动载荷
Peak static load|بیشینه بار استاتیکی|Charge statique maximale|Maximale statische Last|Carga estática máxima|峰值静载荷
Average speed|سرعت متوسط|Vitesse moyenne|Mittlere Drehzahl|Velocidad media|平均转速
Cycle duration|مدت چرخه|Durée du cycle|Zyklusdauer|Duración del ciclo|循环时长
Viscosity ratio κ|نسبت ویسکوزیته κ|Rapport de viscosité κ|Viskositätsverhältnis κ|Relación de viscosidad κ|黏度比 κ
Side-fed replenishment|گریس تکمیلی از کنار|Regraissage latéral|Seitliche Nachschmierung|Relubricación lateral|侧向补脂量
OD circumferential speed (geometric)|سرعت محیطی قطر خارجی (هندسی)|Vitesse périphérique extérieure (géométrique)|Umfangsgeschwindigkeit außen (geometrisch)|Velocidad periférica exterior (geométrica)|外径圆周速度（几何）
Dimensions (mm)|ابعاد (mm)|Dimensions (mm)|Abmessungen (mm)|Dimensiones (mm)|尺寸 (mm)
Speed limit|حد سرعت|Vitesse limite|Grenzdrehzahl|Límite de velocidad|极限转速
Speed check|کنترل سرعت|Contrôle de vitesse|Drehzahlprüfung|Comprobación de velocidad|转速检查
Data status|وضعیت داده|Statut des données|Datenstatus|Estado de datos|数据状态
Signature|مشخصه|Signature|Signatur|Firma|特征
Fundamental (Hz)|فرکانس پایه (Hz)|Fondamentale (Hz)|Grundfrequenz (Hz)|Fundamental (Hz)|基频 (Hz)
Order ×|مرتبه ×|Ordre ×|Ordnung ×|Orden ×|阶次 ×
Deep groove ball|بلبرینگ شیار عمیق|Roulement rigide à billes|Rillenkugellager|Rodamiento rígido de bolas|深沟球轴承
Angular contact ball|بلبرینگ تماس زاویه‌ای|Roulement à billes à contact oblique|Schrägkugellager|Rodamiento de bolas de contacto angular|角接触球轴承
Self-aligning ball|بلبرینگ خودتنظیم|Roulement à rotule sur billes|Pendelkugellager|Rodamiento de bolas a rótula|调心球轴承
Cylindrical roller|رولبرینگ استوانه‌ای|Roulement à rouleaux cylindriques|Zylinderrollenlager|Rodamiento de rodillos cilíndricos|圆柱滚子轴承
Tapered roller|رولبرینگ مخروطی|Roulement à rouleaux coniques|Kegelrollenlager|Rodamiento de rodillos cónicos|圆锥滚子轴承
Spherical roller|رولبرینگ بشکه‌ای|Roulement à rotule sur rouleaux|Pendelrollenlager|Rodamiento de rodillos a rótula|调心滚子轴承
Needle roller|رولبرینگ سوزنی|Roulement à aiguilles|Nadellager|Rodamiento de agujas|滚针轴承
Thrust ball|بلبرینگ کف‌گرد|Butée à billes|Axialkugellager|Rodamiento axial de bolas|推力球轴承
No matching records.|رکورد مطابق یافت نشد.|Aucun enregistrement correspondant.|Keine passenden Einträge.|No hay registros coincidentes.|无匹配记录。
No records match these filters.|رکوردی مطابق فیلترها نیست.|Aucun résultat pour ces filtres.|Keine Einträge für diese Filter.|Ningún registro coincide con estos filtros.|没有符合筛选条件的记录。
Select a bearing to inspect its data.|برای مشاهده داده‌ها یک یاتاقان انتخاب کنید.|Sélectionnez un roulement pour consulter ses données.|Lager auswählen, um seine Daten anzuzeigen.|Seleccione un rodamiento para consultar sus datos.|选择轴承以查看数据。
Search bearings by manufacturer, designation and mounting dimensions.|جستجوی یاتاقان بر اساس سازنده، کد فنی و ابعاد نصب.|Rechercher par fabricant, désignation et dimensions de montage.|Lager nach Hersteller, Bezeichnung und Einbaumaßen suchen.|Buscar rodamientos por fabricante, designación y dimensiones de montaje.|按制造商、型号和安装尺寸查询轴承。
Compare exact boundary dimensions without assuming interchangeability.|مقایسه ابعاد اصلی دقیق بدون فرض قابلیت جایگزینی.|Comparer les dimensions d’encombrement exactes sans présumer l’interchangeabilité.|Exakte Anschlussmaße vergleichen, ohne Austauschbarkeit anzunehmen.|Comparar dimensiones exactas sin presuponer intercambiabilidad.|比较精确外形尺寸，不假定可互换性。
Calculate basic rating life, adjusted life and static safety.|محاسبه عمر نامی پایه، عمر اصلاح‌شده و ایمنی استاتیکی.|Calculer la durée nominale, la durée corrigée et la sécurité statique.|Nennlebensdauer, modifizierte Lebensdauer und statische Sicherheit berechnen.|Calcular vida nominal, vida modificada y seguridad estática.|计算基本额定寿命、修正寿命和静安全系数。
Aggregate speed and load history using revolution-weighted fatigue damage.|ترکیب تاریخچه سرعت و بار بر مبنای آسیب خستگی وزن‌دهی‌شده با تعداد دور.|Combiner les historiques de vitesse et de charge par le dommage de fatigue pondéré par les tours.|Drehzahl- und Lastverlauf mittels umlaufgewichteter Ermüdungsschädigung zusammenfassen.|Combinar el historial de velocidad y carga mediante daño por fatiga ponderado por revoluciones.|采用按转数加权的疲劳损伤汇总转速和载荷历程。
Filter mounting envelope, basic life, static safety and catalog speed.|فیلتر بر اساس ابعاد نصب، عمر پایه، ایمنی استاتیکی و سرعت کاتالوگ.|Filtrer selon les dimensions, la durée de base, la sécurité statique et la vitesse catalogue.|Nach Einbauraum, Nennlebensdauer, statischer Sicherheit und Katalogdrehzahl filtern.|Filtrar por dimensiones de montaje, vida básica, seguridad estática y velocidad de catálogo.|按安装空间、基本寿命、静安全系数和目录转速筛选。
Ideal kinematic defect orders, harmonics and shaft frequency.|مرتبه‌های سینماتیکی ایده‌آل عیب، هارمونیک‌ها و فرکانس شفت.|Ordres cinématiques idéaux des défauts, harmoniques et fréquence d’arbre.|Ideale kinematische Schadensordnungen, Harmonische und Wellenfrequenz.|Órdenes cinemáticos ideales de defecto, armónicos y frecuencia del eje.|理想运动学故障阶次、谐波和轴频率。
Operating viscosity ratio and side-fed grease replenishment estimate.|نسبت ویسکوزیته کاری و تخمین مقدار گریس تکمیلی از کنار.|Rapport de viscosité en service et estimation du regraissage latéral.|Betriebsviskositätsverhältnis und Schätzung der seitlichen Nachschmiermenge.|Relación de viscosidad de servicio y estimación de relubricación lateral.|工作黏度比和侧向补脂量估算。
Import manufacturer records from a CSV file. Files remain on this device.|ورود داده‌های سازنده از فایل CSV؛ فایل‌ها روی همین دستگاه باقی می‌مانند.|Importer des données fabricant depuis un CSV. Les fichiers restent sur cet appareil.|Herstellerdaten aus einer CSV-Datei importieren. Dateien bleiben auf diesem Gerät.|Importar datos del fabricante desde CSV. Los archivos permanecen en este dispositivo.|从 CSV 导入制造商记录。文件保留在本设备上。
Manual inputs · illustrative starting values|ورودی دستی · مقادیر اولیه نمونه|Saisie manuelle · valeurs initiales indicatives|Manuelle Eingaben · beispielhafte Startwerte|Entrada manual · valores iniciales ilustrativos|手动输入 · 示例初始值
Manual ratings / bearing type|ظرفیت‌های دستی / نوع یاتاقان|Charges nominales / type saisis manuellement|Manuelle Tragzahlen / Lagerart|Capacidades nominales / tipo manuales|手动额定载荷 / 轴承种类
Inputs changed. Recalculate to update results.|ورودی‌ها تغییر کرده‌اند؛ برای به‌روزرسانی نتایج دوباره محاسبه کنید.|Paramètres modifiés. Recalculer les résultats.|Eingaben geändert. Ergebnisse neu berechnen.|Datos modificados. Recalcular los resultados.|输入已更改，请重新计算结果。
Inputs or catalogue changed. Recalculate to update results.|ورودی‌ها یا کاتالوگ تغییر کرده‌اند؛ دوباره محاسبه کنید.|Paramètres ou catalogue modifiés. Recalculer les résultats.|Eingaben oder Katalog geändert. Ergebnisse neu berechnen.|Datos o catálogo modificados. Recalcular los resultados.|输入或目录已更改，请重新计算结果。
e.g. 6205, NU 305|مثلاً 6205، NU 305|p. ex. 6205, NU 305|z. B. 6205, NU 305|p. ej. 6205, NU 305|例如 6205, NU 305
e.g. SKF|مثلاً SKF|p. ex. SKF|z. B. SKF|p. ej. SKF|例如 SKF
Limit (rpm)|حد سرعت (rpm)|Limite (rpm)|Grenze (rpm)|Límite (rpm)|极限 (rpm)
Grease (rpm)|گریس (rpm)|Graisse (rpm)|Fett (rpm)|Grasa (rpm)|脂润滑 (rpm)
Oil (rpm)|روغن (rpm)|Huile (rpm)|Öl (rpm)|Aceite (rpm)|油润滑 (rpm)
Reference (rpm)|مرجع (rpm)|Référence (rpm)|Referenz (rpm)|Referencia (rpm)|参考 (rpm)
Variant / note|گونه / یادداشت|Variante / note|Variante / Hinweis|Variante / nota|变型 / 注释
Interface labels translated; source notes, detailed warnings, charts and technical documentation remain in English.|برچسب‌های رابط ترجمه شده‌اند؛ یادداشت‌های منبع، هشدارهای تفصیلی، نمودارها و مستندات فنی به انگلیسی هستند.|Libellés traduits ; notes sources, avertissements détaillés, graphiques et documentation technique restent en anglais.|Oberflächenbeschriftungen übersetzt; Quellenhinweise, detaillierte Warnungen, Diagramme und technische Dokumentation bleiben englisch.|Etiquetas traducidas; notas de fuente, advertencias detalladas, gráficos y documentación técnica permanecen en inglés.|界面标签已翻译；来源注释、详细警告、图表和技术文档仍为英文。`;
const dictionary=new Map(rows.split('\n').map(line=>{const [key,...values]=line.split('|');return [key,values];}));
const selector=document.getElementById('language');
const scope=document.getElementById('languageScope');
const originals=new WeakMap();
const placeholders=new Map([...document.querySelectorAll('input[placeholder]')].map(el=>[el,el.getAttribute('placeholder')]));
const eligible='#nav button,.identity small,.online,.breadcrumb,.intro,.overview,.panel h2,.panel h3,.panel label,.panel button:not(.pick),.pagination button,thead th,.metric small,.metric-list small,.detail .empty,.output .empty,.output .note,#lifeIdentity,#catalogRows td:nth-child(3),#compareOut td:nth-child(3),.localized-family,.panel select option,#print,#languageScope,#languageLabel';
const excluded='script,style,datalist,textarea,.source,.formula,.tag,.pick,.detail-title,.detail-brand,#catalogReferences,#language';
for(const h of document.querySelectorAll('.view h1'))h.dataset.englishTitle=h.textContent;
let language='en';
function translated(key){return dictionary.get(key)?.[locales.indexOf(language)-1]||key;}
function refresh(){
 observer.disconnect();
 for(const [input,key] of placeholders)input.setAttribute('placeholder',translated(key));
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;
 while((node=walker.nextNode())){
  const parent=node.parentElement;
  if(!parent||!parent.closest(eligible)||parent.closest(excluded))continue;
  const prev=originals.get(node),raw=node.nodeValue;
  const original=prev&&raw===prev.rendered?prev.original:raw;
  const key=original.trim();if(!dictionary.has(key)){originals.delete(node);continue;}
  if(parent.tagName==='OPTION'&&!parent.hasAttribute('value'))parent.value=parent.value;
  const rendered=original.replace(key,translated(key));
  if(raw!==rendered)node.nodeValue=rendered;
  originals.set(node,{original,rendered});
 }
 observer.observe(document.body,{subtree:true,childList:true,characterData:true});
}
const observer=new MutationObserver(refresh);
function selectLanguage(value){
 language=locales.includes(value)?value:'en';selector.value=language;
 document.documentElement.lang=language;document.documentElement.dir=language==='fa'?'rtl':'ltr';
 scope.hidden=language==='en';
 selector.setAttribute('aria-label',translated('Language'));
 refresh();
}
selector.addEventListener('change',()=>{selectLanguage(selector.value);try{localStorage.setItem('ms-bearing-workbench-language',language)}catch(e){/* session preference remains available */}});
let saved='en';try{saved=localStorage.getItem('ms-bearing-workbench-language')||'en'}catch(e){/* English fallback */}
selectLanguage(saved);
})();
