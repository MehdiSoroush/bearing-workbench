/* Offline interface localization. Catalog data, identifiers and calculations are not translated. */
(()=>{
'use strict';
const locales=['en','fa','fr','de','es','zh-CN'];
const rows=`Catalogue|کاتالوگ|Catalogue|Katalog|Catálogo|目录
Engineering calculations|محاسبات مهندسی|Calculs techniques|Technische Berechnungen|Cálculos de ingeniería|工程计算
Condition and maintenance|پایش وضعیت و نگهداری|Surveillance et maintenance|Zustand und Wartung|Condición y mantenimiento|状态与维护
Resources|منابع|Ressources|Ressourcen|Recursos|资源
Clear filters|پاک کردن فیلترها|Effacer les filtres|Filter zurücksetzen|Borrar filtros|清除筛选
Language|زبان|Langue|Sprache|Idioma|语言
Engineering workspace|محیط کار مهندسی|Espace de travail|Technischer Arbeitsbereich|Espacio de ingeniería|工程工作区
Mechanical Engineering|مهندسی مکانیک|Génie mécanique|Maschinenbau|Ingeniería mecánica|机械工程
Offline workspace|محیط کار آفلاین|Espace hors ligne|Offline-Arbeitsbereich|Espacio sin conexión|离线工作区
Catalog explorer|جستجوی کاتالوگ|Explorateur de catalogue|Katalogsuche|Explorador de catálogos|目录查询
Cross-brand comparison|مقایسه بین برندها|Comparaison multimarque|Herstellervergleich|Comparación entre marcas|跨品牌比较
Rating life & load|عمر نامی و بار|Durée nominale et charge|Nennlebensdauer und Last|Vida nominal y carga|额定寿命与载荷
Variable duty cycle|چرخه کاری متغیر|Cycle de service variable|Veränderliches Lastkollektiv|Ciclo de trabajo variable|变工况循环
Candidate screening|غربالگری گزینه‌ها|Présélection|Vorauswahl|Preselección|候选筛选
Failure frequencies|فرکانس های خرابی|Fréquences de défaut|Schadensfrequenzen|Frecuencias de defecto|故障频率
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
Angular contact spherical plain|یاتاقان لغزشی کروی تماس زاویه‌ای|Rotule lisse à contact oblique|Schräg-Gelenklager|Rótula radial de contacto angular|角接触关节轴承
Angular contact spindle ball|بلبرینگ اسپیندل تماس زاویه‌ای|Roulement de broche à billes à contact oblique|Spindel-Schrägkugellager|Rodamiento de husillo de bolas de contacto angular|主轴角接触球轴承
Angular contact thrust ball|بلبرینگ کف‌گرد تماس زاویه‌ای|Butée à billes à contact oblique|Axial-Schrägkugellager|Rodamiento axial de bolas de contacto angular|推力角接触球轴承
Barrel roller|رولبرینگ بشکه‌ای تک‌ردیفه|Roulement à rouleaux en tonneau|Tonnenlager|Rodamiento de rodillos de barrilete|鼓形滚子轴承
CARB toroidal roller|رولبرینگ توروئیدی CARB|Roulement à rouleaux toroïdaux CARB|CARB-Toroidalrollenlager|Rodamiento de rodillos toroidales CARB|CARB 圆环滚子轴承
Combined needle roller / angular contact ball|یاتاقان ترکیبی سوزنی و ساچمه‌ای تماس زاویه‌ای|Roulement combiné à aiguilles et billes à contact oblique|Kombiniertes Nadel-/Schrägkugellager|Rodamiento combinado de agujas y bolas de contacto angular|组合式滚针与角接触球轴承
Combined needle roller / axial cylindrical roller|یاتاقان ترکیبی سوزنی و رولبرینگ استوانه‌ای کف‌گرد|Roulement combiné à aiguilles et butée à rouleaux cylindriques|Kombiniertes Nadel-/Axial-Zylinderrollenlager|Rodamiento combinado de agujas y rodillos cilíndricos axiales|组合式滚针与推力圆柱滚子轴承
Combined needle roller / axial deep groove ball|یاتاقان ترکیبی سوزنی و ساچمه‌ای شیار عمیق محوری|Roulement combiné à aiguilles et butée à billes à gorge profonde|Kombiniertes Nadel-/Axial-Rillenkugellager|Rodamiento combinado de agujas y bolas axiales de ranura profunda|组合式滚针与推力深沟球轴承
Crossed roller|رولبرینگ غلتک متقاطع|Roulement à rouleaux croisés|Kreuzrollenlager|Rodamiento de rodillos cruzados|交叉滚子轴承
Cylindrical roller thrust|رولبرینگ استوانه‌ای کف‌گرد|Butée à rouleaux cylindriques|Axial-Zylinderrollenlager|Rodamiento axial de rodillos cilíndricos|推力圆柱滚子轴承
Double row angular contact ball|بلبرینگ تماس زاویه‌ای دوردیفه|Roulement à billes à contact oblique à deux rangées|Zweireihiges Schrägkugellager|Rodamiento de bolas de contacto angular de dos hileras|双列角接触球轴承
Double row cylindrical roller|رولبرینگ استوانه‌ای دوردیفه|Roulement à rouleaux cylindriques à deux rangées|Zweireihiges Zylinderrollenlager|Rodamiento de rodillos cilíndricos de dos hileras|双列圆柱滚子轴承
Double row deep groove ball|بلبرینگ شیار عمیق دوردیفه|Roulement rigide à billes à deux rangées|Zweireihiges Rillenkugellager|Rodamiento rígido de bolas de dos hileras|双列深沟球轴承
Double row full complement cylindrical roller|رولبرینگ استوانه‌ای دوردیفه بدون قفسه|Roulement à rouleaux cylindriques jointifs à deux rangées|Zweireihiges vollrolliges Zylinderrollenlager|Rodamiento de rodillos cilíndricos de dos hileras sin jaula|双列满装圆柱滚子轴承
Double row tapered roller|رولبرینگ مخروطی دوردیفه|Roulement à rouleaux coniques à deux rangées|Zweireihiges Kegelrollenlager|Rodamiento de rodillos cónicos de dos hileras|双列圆锥滚子轴承
Double-direction thrust ball|بلبرینگ کف‌گرد دوطرفه|Butée à billes à double effet|Zweiseitig wirkendes Axialkugellager|Rodamiento axial de bolas de doble efecto|双向推力球轴承
Filling-slot ball|بلبرینگ با شیار پرکردن ساچمه|Roulement à billes avec encoches de remplissage|Kugellager mit Füllnuten|Rodamiento de bolas con ranuras de llenado|带装球缺口的球轴承
Four-point contact ball|بلبرینگ تماس چهار نقطه‌ای|Roulement à billes à quatre points de contact|Vierpunktlager|Rodamiento de bolas de cuatro puntos de contacto|四点接触球轴承
Four-row cylindrical roller|رولبرینگ استوانه‌ای چهار ردیفه|Roulement à rouleaux cylindriques à quatre rangées|Vierreihiges Zylinderrollenlager|Rodamiento de rodillos cilíndricos de cuatro hileras|四列圆柱滚子轴承
Four-row tapered roller|رولبرینگ مخروطی چهار ردیفه|Roulement à rouleaux coniques à quatre rangées|Vierreihiges Kegelrollenlager|Rodamiento de rodillos cónicos de cuatro hileras|四列圆锥滚子轴承
Full complement cylindrical roller|رولبرینگ استوانه‌ای بدون قفسه|Roulement à rouleaux cylindriques jointifs|Vollrolliges Zylinderrollenlager|Rodamiento de rodillos cilíndricos sin jaula|满装圆柱滚子轴承
High-capacity cylindrical roller|رولبرینگ استوانه‌ای با ظرفیت بالا|Roulement à rouleaux cylindriques de grande capacité|Hochtragfähiges Zylinderrollenlager|Rodamiento de rodillos cilíndricos de alta capacidad|高承载圆柱滚子轴承
Long cylindrical roller|رولبرینگ غلتک استوانه‌ای بلند|Roulement à rouleaux cylindriques longs|Lager mit langen Zylinderrollen|Rodamiento de rodillos cilíndricos largos|长圆柱滚子轴承
Low friction cylindrical roller|رولبرینگ استوانه‌ای کم‌اصطکاک|Roulement à rouleaux cylindriques à faible frottement|Reibungsarmes Zylinderrollenlager|Rodamiento de rodillos cilíndricos de baja fricción|低摩擦圆柱滚子轴承
Matched angular contact ball pair|جفت بلبرینگ تماس زاویه‌ای همسان‌سازی‌شده|Paire appariée de roulements à billes à contact oblique|Gepaarte Schrägkugellager|Par apareado de rodamientos de bolas de contacto angular|配对角接触球轴承
Matched tapered roller pair|جفت رولبرینگ مخروطی همسان‌سازی‌شده|Paire appariée de roulements à rouleaux coniques|Gepaarte Kegelrollenlager|Par apareado de rodamientos de rodillos cónicos|配对圆锥滚子轴承
Multiple row full complement cylindrical roller|رولبرینگ استوانه‌ای چندردیفه بدون قفسه|Roulement à rouleaux cylindriques jointifs à plusieurs rangées|Mehrreihiges vollrolliges Zylinderrollenlager|Rodamiento de rodillos cilíndricos de varias hileras sin jaula|多列满装圆柱滚子轴承
One-way clutch|کلاچ یک‌طرفه|Roue libre|Freilauf|Embrague unidireccional|单向离合器
Spherical plain|یاتاقان لغزشی کروی|Rotule lisse|Gelenklager|Rótula esférica lisa|关节轴承
Spherical roller thrust|رولبرینگ بشکه‌ای کف‌گرد|Butée à rotule sur rouleaux|Axial-Pendelrollenlager|Rodamiento axial de rodillos a rótula|推力调心滚子轴承
Split cylindrical roller|رولبرینگ استوانه‌ای دو تکه|Roulement à rouleaux cylindriques en deux parties|Geteiltes Zylinderrollenlager|Rodamiento de rodillos cilíndricos partido|剖分式圆柱滚子轴承
Split spherical roller|رولبرینگ بشکه‌ای دو تکه|Roulement à rotule sur rouleaux en deux parties|Geteiltes Pendelrollenlager|Rodamiento de rodillos a rótula partido|剖分式调心滚子轴承
Stainless deep groove ball|بلبرینگ شیار عمیق فولاد زنگ‌نزن|Roulement rigide à billes en acier inoxydable|Rillenkugellager aus nichtrostendem Stahl|Rodamiento rígido de bolas de acero inoxidable|不锈钢深沟球轴承
Stud-type track roller|غلتک مسیر با پین|Galet de came à axe|Kurvenrolle mit Bolzen|Rodillo de leva con perno|螺栓型滚轮轴承
Tapered roller (metric)|رولبرینگ مخروطی (متریک)|Roulement à rouleaux coniques (métrique)|Kegelrollenlager (metrisch)|Rodamiento de rodillos cónicos (métrico)|圆锥滚子轴承（公制）
Tapered roller thrust|رولبرینگ مخروطی کف‌گرد|Butée à rouleaux coniques|Axial-Kegelrollenlager|Rodamiento axial de rodillos cónicos|推力圆锥滚子轴承
Thin-section ball|بلبرینگ مقطع نازک|Roulement à billes à section mince|Dünnring-Kugellager|Rodamiento de bolas de sección delgada|薄壁球轴承
Thin-section four-point contact ball|بلبرینگ مقطع نازک تماس چهار نقطه‌ای|Roulement à billes à section mince à quatre points de contact|Dünnring-Vierpunktlager|Rodamiento de bolas de sección delgada de cuatro puntos de contacto|薄壁四点接触球轴承
Thrust spherical plain|یاتاقان لغزشی کروی کف‌گرد|Butée à rotule lisse|Axial-Gelenklager|Rótula esférica lisa axial|推力关节轴承
Toroidal roller|رولبرینگ توروئیدی|Roulement à rouleaux toroïdaux|Toroidalrollenlager|Rodamiento de rodillos toroidales|圆环滚子轴承
Yoke-type track roller|غلتک مسیر با حلقه داخلی یا سوراخ نصب|Galet de roulement à alésage|Stützrolle|Rodillo de apoyo con agujero de montaje|支承型滚轮轴承
No.|ردیف|N°|Nr.|N.º|序号
Variant / source note|گونه / یادداشت منبع|Variante / note source|Ausführung / Quellenhinweis|Variante / nota de fuente|变型 / 来源说明
Variant / source note describes the catalog configuration, rating basis or verification cautions; not a standardized suffix decoder.|یادداشت منبع پیکربندی کاتالوگ، مبنای ظرفیت یا موارد نیازمند بررسی را بیان می‌کند؛ راهنمای استاندارد پسوندها نیست.|La note source décrit la configuration, la base de cotation ou les contrôles à effectuer ; elle ne décode pas les suffixes normalisés.|Der Quellenhinweis beschreibt Katalogausführung, Tragzahlbasis oder Prüfhinweise; keine genormte Suffixdekodierung.|La nota de fuente describe la configuración, la base de capacidad o las comprobaciones necesarias; no descodifica sufijos normalizados.|来源说明描述目录配置、额定值依据或核查事项，并非标准后缀解码器。
Shaft rotation (1×)|دوران شفت (۱×)|Rotation de l'arbre (1×)|Wellendrehfrequenz (1×)|Rotación del eje (1×)|轴转频（1×）
Fundamental train frequency (cage)|فرکانس پایه گردش قفسه|Fréquence fondamentale de cage|Käfigumlauffrequenz|Frecuencia fundamental de jaula|保持架基频
Ball pass frequency, outer race|فرکانس عبور ساچمه از حلقه خارجی|Fréquence de passage des billes sur la bague extérieure|Überrollfrequenz des Außenrings|Frecuencia de paso de bolas en pista exterior|外圈滚动体通过频率
Ball pass frequency, inner race|فرکانس عبور ساچمه از حلقه داخلی|Fréquence de passage des billes sur la bague intérieure|Überrollfrequenz des Innenrings|Frecuencia de paso de bolas en pista interior|内圈滚动体通过频率
Ball spin frequency (rolling element)|فرکانس چرخش غلتشی ساچمه یا غلتک|Fréquence de rotation de l'élément roulant|Wälzkörperdrehfrequenz|Frecuencia de giro del elemento rodante|滚动体自转频率
Twice ball spin frequency|دو برابر فرکانس چرخش ساچمه یا غلتک|Deux fois la fréquence de rotation de l'élément roulant|Doppelte Wälzkörperdrehfrequenz|Doble frecuencia de giro del elemento rodante|滚动体自转频率的两倍
Fundamentals & harmonics|فرکانس‌های پایه و هارمونیک‌ها|Fondamentales et harmoniques|Grundfrequenzen und Harmonische|Fundamentales y armónicos|基频与谐波
Basic life vs. equivalent dynamic load|عمر نامی پایه بر حسب بار دینامیکی معادل|Durée de base selon la charge dynamique équivalente|Grundlebensdauer über äquivalenter dynamischer Last|Vida básica frente a carga dinámica equivalente|基本额定寿命与当量动载荷
Frequency (Hz)|فرکانس (Hz)|Fréquence (Hz)|Frequenz (Hz)|Frecuencia (Hz)|频率 (Hz)
Hours|ساعت|Heures|Stunden|Horas|小时
Each lane identifies a signature. Tall markers indicate fundamentals; short markers indicate harmonics. Marker height does not represent vibration amplitude.|هر ردیف یک مشخصه را نشان می‌دهد. نشانگر بلند فرکانس پایه و کوتاه هارمونیک است؛ ارتفاع نشانگر دامنه ارتعاش نیست.|Chaque ligne identifie une signature. Les traits hauts indiquent les fondamentales, les courts les harmoniques ; leur hauteur ne représente pas l'amplitude vibratoire.|Jede Zeile zeigt eine Signatur. Hohe Marker kennzeichnen Grundfrequenzen, kurze Harmonische; die Höhe ist keine Schwingungsamplitude.|Cada fila identifica una firma. Las marcas altas son fundamentales, las cortas armónicos; la altura no representa amplitud de vibración.|每行对应一种特征频率。长标记为基频，短标记为谐波；高度不代表振动幅值。
Interface and bundled bearing families are localized. Common notes and scope are translated; other source notes, detailed warnings and remaining technical documentation retain their original English wording.|رابط و خانواده‌های یاتاقان موجود ترجمه شده‌اند. یادداشت‌های رایج و دامنه کاربرد ترجمه شده‌اند؛ سایر یادداشت‌های منبع، هشدارهای تفصیلی و بخش‌های دیگر مستندات فنی به انگلیسی باقی می‌مانند.|L’interface et les familles incluses sont localisées. Les notes courantes et le périmètre sont traduits ; les autres notes sources, avertissements détaillés et le reste de la documentation technique restent en anglais.|Oberfläche und enthaltene Lagerbauarten sind lokalisiert. Häufige Hinweise und der Anwendungsbereich sind übersetzt; andere Quellenhinweise, ausführliche Warnungen und die übrige technische Dokumentation bleiben Englisch.|La interfaz y las familias incluidas están localizadas. Se traducen las notas comunes y el alcance; las demás notas de fuente, advertencias detalladas y el resto de la documentación técnica permanecen en inglés.|界面与内置轴承类型已本地化。常见说明与适用范围已翻译；其他来源说明、详细警告及其余技术文档保留英文原文。
2018 catalog extraction; confirm current product data.|استخراج از کاتالوگ ۲۰۱۸؛ داده‌های فعلی محصول را تأیید کنید.|Extraction du catalogue 2018 ; vérifier les données actuelles du produit.|Katalogauszug von 2018; aktuelle Produktdaten prüfen.|Extracción del catálogo de 2018; confirmar los datos actuales del producto.|提取自2018年目录；核实现行产品数据。
Thermal reference speed is not an operating limit.|سرعت مرجع حرارتی حد سرعت کاری نیست.|La vitesse de référence thermique n'est pas une limite de fonctionnement.|Die thermische Bezugsdrehzahl ist keine Betriebsgrenze.|La velocidad de referencia térmica no es un límite operativo.|热参考转速不是运行极限。
Oil thermal reference speed; not a verified operating limit (section 6.2.1).|سرعت مرجع حرارتی روغن؛ حد کاری تأییدشده نیست (بخش 6.2.1).|Vitesse de référence thermique avec huile ; limite de fonctionnement non vérifiée (section 6.2.1).|Thermische Bezugsdrehzahl bei Öl; keine verifizierte Betriebsgrenze (Abschnitt 6.2.1).|Velocidad de referencia térmica con aceite; no es un límite operativo verificado (sección 6.2.1).|油润滑热参考转速；非已核实的运行极限（第6.2.1节）。
Total width T.|عرض کل T.|Largeur totale T.|Gesamtbreite T.|Anchura total T.|总宽度 T。
Design speed limit.|حد سرعت طراحی.|Vitesse limite de conception.|Konstruktive Grenzdrehzahl.|Límite de velocidad de diseño.|设计极限转速。
Check lubricant and thermal operating conditions.|روانکار و شرایط حرارتی کارکرد را بررسی کنید.|Vérifier le lubrifiant et les conditions thermiques de service.|Schmierstoff und thermische Betriebsbedingungen prüfen.|Comprobar el lubricante y las condiciones térmicas de servicio.|检查润滑剂与运行热条件。
Grease limit is 75% of tabulated kinematic limiting speed per printed page 277; check thermal operating conditions.|حد سرعت گریس طبق صفحه چاپی ۲۷۷ برابر ۷۵٪ حد سرعت سینماتیکی جدول است؛ شرایط حرارتی را بررسی کنید.|La limite avec graisse vaut 75 % de la vitesse limite cinématique du tableau selon la page imprimée 277 ; vérifier les conditions thermiques.|Fettgrenzdrehzahl beträgt 75 % der tabellierten kinematischen Grenzdrehzahl gemäß Druckseite 277; thermische Bedingungen prüfen.|El límite con grasa es el 75 % del límite cinemático tabulado según la página impresa 277; comprobar las condiciones térmicas.|按印刷页277，脂润滑极限为表列运动学极限转速的75%；核查热运行条件。
Inner/outer ring.|حلقه داخلی/خارجی.|Bague intérieure/extérieure.|Innen-/Außenring.|Aro interior/exterior.|内圈/外圈。
Inner ring / outer ring.|حلقه داخلی / حلقه خارجی.|Bague intérieure / bague extérieure.|Innenring / Außenring.|Aro interior / aro exterior.|内圈 / 外圈。
Confirm variant and equivalent-load factors.|گونه یاتاقان و ضرایب بار معادل را تأیید کنید.|Vérifier la variante et les facteurs de charge équivalente.|Ausführung und äquivalente Lastfaktoren prüfen.|Confirmar variante y factores de carga equivalente.|核实变型与当量载荷系数。
Verify axial load capacity for the arrangement.|ظرفیت بار محوری آرایش را بررسی کنید.|Vérifier la capacité axiale du montage.|Axiale Tragfähigkeit der Anordnung prüfen.|Verificar la capacidad axial de la disposición.|核查布置的轴向承载能力。
Confirm cage and applicable speed with NTN.|قفسه و سرعت مجاز را با NTN تأیید کنید.|Vérifier la cage et la vitesse applicable auprès de NTN.|Käfig und zulässige Drehzahl bei NTN prüfen.|Confirmar la jaula y velocidad aplicable con NTN.|向 NTN 核实保持架和适用转速。
Machined cage ratings.|ظرفیت‌های نامی قفسه ماشین‌کاری‌شده.|Charges nominales pour cage usinée.|Tragzahlen für Massivkäfig.|Capacidades nominales para jaula mecanizada.|机加工保持架对应额定值。
Dynamic rating C1.|ظرفیت دینامیکی C1.|Charge dynamique C1.|Dynamische Tragzahl C1.|Capacidad dinámica C1.|额定动载荷 C1。
B denotes total width T.|B نشان‌دهنده عرض کل T است.|B désigne la largeur totale T.|B bezeichnet die Gesamtbreite T.|B indica la anchura total T.|B 表示总宽度 T。
Alternative design.|طرح جایگزین.|Conception alternative.|Alternative Ausführung.|Diseño alternativo.|替代设计。
Confirm speed and axial load capacity.|سرعت و ظرفیت بار محوری را تأیید کنید.|Vérifier la vitesse et la capacité axiale.|Drehzahl und axiale Tragfähigkeit prüfen.|Confirmar velocidad y capacidad axial.|核实转速和轴向承载能力。
ZKL New Force designation in source.|نام‌گذاری ZKL New Force در منبع.|Désignation ZKL New Force dans la source.|Bezeichnung ZKL New Force in der Quelle.|Designación ZKL New Force en la fuente.|来源中的 ZKL New Force 型号。
Overall mounting width T.|عرض نصب کل T.|Largeur totale de montage T.|Gesamteinbaubreite T.|Anchura total de montaje T.|总安装宽度 T。
Single-row cylindrical roller; radial ratings and separate lubricant speed limits.|رولبرینگ استوانه‌ای تک‌ردیفه؛ ظرفیت‌های شعاعی و حدود سرعت مستقل روانکارها.|Roulement à rouleaux cylindriques à une rangée ; charges radiales et limites de vitesse distinctes selon le lubrifiant.|Einreihiges Zylinderrollenlager; radiale Tragzahlen und getrennte Schmierstoff-Grenzdrehzahlen.|Rodamiento de rodillos cilíndricos de una hilera; capacidades radiales y límites de velocidad separados según lubricante.|单列圆柱滚子轴承；径向额定载荷及分润滑剂的极限转速。
Cylindrical bore.|سوراخ استوانه‌ای.|Alésage cylindrique.|Zylindrische Bohrung.|Agujero cilíndrico.|圆柱孔。
Verify cage and speed before selection.|پیش از انتخاب، قفسه و سرعت را بررسی کنید.|Vérifier la cage et la vitesse avant sélection.|Käfig und Drehzahl vor der Auswahl prüfen.|Verificar jaula y velocidad antes de seleccionar.|选型前核查保持架与转速。
Speed limits depend on cage type.|حدود سرعت به نوع قفسه وابسته‌اند.|Les vitesses limites dépendent du type de cage.|Grenzdrehzahlen hängen vom Käfigtyp ab.|Los límites de velocidad dependen del tipo de jaula.|极限转速取决于保持架类型。
Machined cage.|قفسه ماشین‌کاری‌شده.|Cage usinée.|Massivkäfig.|Jaula mecanizada.|机加工保持架。
Pair ratings and overall width B1.|ظرفیت‌های جفت و عرض کل B1.|Charges nominales de la paire et largeur totale B1.|Tragzahlen des Paares und Gesamtbreite B1.|Capacidades del par y anchura total B1.|配对额定载荷与总宽度 B1。
Tapered bore.|سوراخ مخروطی.|Alésage conique.|Kegelige Bohrung.|Agujero cónico.|圆锥孔。
Verify mounting arrangement.|آرایش نصب را بررسی کنید.|Vérifier le montage.|Einbauanordnung prüfen.|Verificar la disposición de montaje.|核查安装布置。
Mass omitted for separate angle-ring column.|جرم مربوط به ستون حلقه زاویه‌ای جداگانه حذف شده است.|Masse omise pour la colonne de bague d'épaulement séparée.|Masse für separate Winkelringspalte weggelassen.|Masa omitida para la columna del aro angular separado.|独立角圈列质量未录入。
Duplex ratings and total mounting width 2B.|ظرفیت‌های جفت و عرض کل نصب 2B.|Charges nominales de la paire duplex et largeur totale de montage 2B.|Duplex-Tragzahlen und Gesamteinbaubreite 2B.|Capacidades del conjunto dúplex y anchura total de montaje 2B.|双联额定载荷与总安装宽度 2B。
Closure-specific speed values withheld pending confirmation of thermal versus mechanical limits.|مقادیر سرعت مربوط به نوع آب‌بندی تا تأیید حدود حرارتی یا مکانیکی درج نشده‌اند.|Valeurs de vitesse propres à la fermeture omises en attente de confirmation des limites thermiques ou mécaniques.|Ausführungsbezogene Drehzahlen bis zur Klärung thermischer oder mechanischer Grenzen zurückgehalten.|Velocidades específicas del cierre retenidas hasta confirmar límites térmicos o mecánicos.|密封结构对应转速暂不列出，待确认热极限或机械极限。
Individual catalog feature.|ویژگی خاص کاتالوگ.|Caractéristique individuelle du catalogue.|Einzelnes Katalogmerkmal.|Característica individual del catálogo.|目录中的单独特征。
Open-bearing speeds excluded.|سرعت‌های یاتاقان باز درج نشده‌اند.|Vitesses des roulements ouverts exclues.|Drehzahlen offener Lager ausgeschlossen.|Velocidades de rodamientos abiertos excluidas.|未采用开式轴承转速。
Overall width 2B and assembly ratings.|عرض کل 2B و ظرفیت‌های مجموعه.|Largeur totale 2B et charges nominales de l'ensemble.|Gesamtbreite 2B und Tragzahlen der Baugruppe.|Anchura total 2B y capacidades del conjunto.|总宽度 2B 与组件额定载荷。
Speed shown only when within 80% of the single-bearing limit.|سرعت فقط در صورت قرارگیری در محدوده ۸۰٪ حد یاتاقان منفرد نمایش داده می‌شود.|Vitesse indiquée uniquement dans la limite de 80 % de celle du roulement individuel.|Drehzahl nur bei Einhaltung von 80 % der Einzellagergrenze angegeben.|Velocidad indicada solo si está dentro del 80 % del límite del rodamiento individual.|仅在不超过单个轴承极限的80%时显示转速。
Radial ratings.|ظرفیت‌های شعاعی.|Charges nominales radiales.|Radiale Tragzahlen.|Capacidades radiales.|径向额定载荷。
Include applied moments in the manufacturer’s equivalent load calculation.|گشتاورهای اعمالی را در محاسبه بار معادل سازنده لحاظ کنید.|Inclure les moments appliqués dans le calcul de charge équivalente du fabricant.|Einwirkende Momente in der äquivalenten Lastberechnung des Herstellers berücksichtigen.|Incluir momentos aplicados en el cálculo de carga equivalente del fabricante.|在制造商当量载荷计算中考虑外加力矩。
Single row.|تک‌ردیفه.|Une rangée.|Einreihig.|Una hilera.|单列。
Catalog closure-specific grease speed; an oil limit is not established (printed page 277).|سرعت گریس مخصوص نوع آب‌بندی کاتالوگ؛ حد سرعت روغن مشخص نشده است (صفحه چاپی ۲۷۷).|Vitesse avec graisse spécifique à la fermeture du catalogue ; limite avec huile non établie (page imprimée 277).|Katalog-Fettdrehzahl für die Verschlussausführung; keine Ölgrenze belegt (Druckseite 277).|Velocidad con grasa específica del cierre del catálogo; límite con aceite no establecido (página impresa 277).|目录中密封结构对应的脂润滑转速；油润滑极限未确定（印刷页277）。
Viscosity screening and side-fed grease replenishment estimate.|غربالگری ویسکوزیته و تخمین مقدار گریس تکمیلی از کنار.|Présélection par viscosité et estimation de relubrification latérale.|Viskositätsprüfung und Abschätzung der seitlichen Nachschmierung.|Cribado por viscosidad y estimación de reposición lateral de grasa.|黏度筛选与侧向补脂量估算。
Lubricant candidate screening|غربالگری روانکارهای پیشنهادی|Présélection des lubrifiants|Schmierstoff-Vorauswahl|Preselección de lubricantes|润滑剂候选筛选
Select the lubricant category specified by the equipment manufacturer. The shortlist compares operating viscosity only.|رده روانکار تعیین‌شده توسط سازنده تجهیز را انتخاب کنید. فهرست پیشنهادی تنها ویسکوزیته کاری را مقایسه می‌کند.|Choisir la catégorie de lubrifiant spécifiée par le fabricant de l’équipement. La présélection compare uniquement la viscosité en service.|Die vom Anlagenhersteller vorgegebene Schmierstoffkategorie wählen. Die Vorauswahl vergleicht nur die Betriebsviskosität.|Seleccionar la categoría de lubricante indicada por el fabricante del equipo. La preselección solo compara la viscosidad de servicio.|选择设备制造商规定的润滑剂类别。候选列表仅比较工作黏度。
Operating temperature (°C)|دمای کاری (°C)|Température de service (°C)|Betriebstemperatur (°C)|Temperatura de servicio (°C)|工作温度 (°C)
OEM lubricant category|رده روانکار تعیین‌شده توسط سازنده تجهیز|Catégorie de lubrifiant spécifiée par le constructeur|Schmierstoffkategorie laut Hersteller|Categoría de lubricante según fabricante|设备制造商规定的润滑剂类别
Circulating / bearing oil|روغن گردشی / یاتاقان|Huile de circulation / de roulement|Umlauf- / Lageröl|Aceite de circulación / para rodamientos|循环油 / 轴承油
Hydraulic oil (OEM specified)|روغن هیدرولیک (طبق مشخصات سازنده)|Huile hydraulique (spécifiée par le constructeur)|Hydrauliköl (laut Herstellervorgabe)|Aceite hidráulico (según fabricante)|液压油（制造商指定）
Bearing grease|گریس یاتاقان|Graisse pour roulements|Wälzlagerfett|Grasa para rodamientos|轴承润滑脂
EP bearing grease (OEM specified)|گریس EP یاتاقان (طبق مشخصات سازنده)|Graisse EP pour roulements (spécifiée par le constructeur)|EP-Wälzlagerfett (laut Herstellervorgabe)|Grasa EP para rodamientos (según fabricante)|极压轴承润滑脂（制造商指定）
Manufacturer reference viscosity (optional, mm²/s)|ویسکوزیته مرجع سازنده (اختیاری، mm²/s)|Viscosité de référence fabricant (facultative, mm²/s)|Hersteller-Bezugsviskosität (optional, mm²/s)|Viscosidad de referencia del fabricante (opcional, mm²/s)|制造商参考黏度（可选，mm²/s）
Custom ν at 40 °C (optional, mm²/s)|ویسکوزیته سفارشی در 40 °C (اختیاری، mm²/s)|ν personnalisée à 40 °C (facultative, mm²/s)|Eigene ν bei 40 °C (optional, mm²/s)|ν personalizada a 40 °C (opcional, mm²/s)|自定义 40 °C 黏度（可选，mm²/s）
Custom ν at 100 °C (optional, mm²/s)|ویسکوزیته سفارشی در 100 °C (اختیاری، mm²/s)|ν personnalisée à 100 °C (facultative, mm²/s)|Eigene ν bei 100 °C (optional, mm²/s)|ν personalizada a 100 °C (opcional, mm²/s)|自定义 100 °C 黏度（可选，mm²/s）
Custom product category is confirmed in its datasheet (including EP, if selected).|رده محصول سفارشی در برگه مشخصات آن تأیید شده است (در صورت انتخاب EP، ویژگی EP نیز تأیید شود).|La fiche technique confirme la catégorie du produit personnalisé (EP compris, si sélectionné).|Die Produktkategorie des eigenen Schmierstoffs ist durch das Datenblatt bestätigt (einschließlich EP, falls gewählt).|La ficha técnica confirma la categoría del producto personalizado (incluido EP, si se selecciona).|自定义产品类别已通过数据表确认（如选极压类别，也确认 EP）。
Screen lubricant candidates|غربالگری روانکارها|Présélectionner les lubrifiants|Schmierstoffe prüfen|Cribar lubricantes|筛选润滑剂
Typical product data are interpolated only between 40 and 100 °C. For grease, enter base-oil viscosity, not grease consistency. The automatic reference estimate is bounded to the published chart; a manufacturer value may override it.|داده‌های معمول محصول تنها در بازه 40 تا 100 °C درون‌یابی می‌شوند. برای گریس، ویسکوزیته روغن پایه را وارد کنید، نه قوام گریس. تخمین خودکار ویسکوزیته مرجع به محدوده نمودار منتشرشده محدود است؛ مقدار مرجع سازنده می‌تواند جایگزین آن شود.|L’interpolation des données types est limitée à 40–100 °C. Pour une graisse, saisir la viscosité de l’huile de base, non la consistance. L’estimation automatique est limitée au diagramme publié ; une valeur fabricant peut la remplacer.|Typische Produktdaten werden nur zwischen 40 und 100 °C interpoliert. Bei Fett die Grundölviskosität eingeben, nicht die Konsistenz. Die automatische Schätzung ist auf das veröffentlichte Diagramm begrenzt; ein Herstellerwert kann sie ersetzen.|Los datos típicos se interpolan solo entre 40 y 100 °C. Para grasa, introducir la viscosidad del aceite base, no la consistencia. La estimación automática se limita al diagrama publicado; puede sustituirse por el valor del fabricante.|典型产品数据仅在 40–100 °C 内插值。润滑脂应输入基础油黏度，而非稠度。自动参考值估算受已发布图表范围限制，可由制造商参考值替代。
Viscosity matches are not lubricant approvals. Verify the exact OEM oil specification, additive package, grease thickener, NLGI consistency, load, seals, speed limits, temperature limits, compatibility and replenishment method. Do not mix lubricants without authorization.|تطابق ویسکوزیته به معنی تأیید روانکار نیست. مشخصات دقیق روغن موردنیاز سازنده، افزودنی‌ها، غلیظ‌کننده گریس، قوام NLGI، بار، آب‌بندها، حدود سرعت و دما، سازگاری و روش روانکاری مجدد را بررسی کنید. روانکارها را بدون مجوز مخلوط نکنید.|Une viscosité compatible ne constitue pas une homologation. Vérifier la spécification d’huile constructeur, les additifs, l’épaississant, la consistance NLGI, la charge, les joints, les limites de vitesse et de température, la compatibilité et la relubrification. Ne pas mélanger les lubrifiants sans autorisation.|Viskositätsübereinstimmung ist keine Schmierstofffreigabe. Exakte OEM-Ölspezifikation, Additive, Fettverdicker, NLGI-Konsistenz, Last, Dichtungen, Drehzahl- und Temperaturgrenzen, Verträglichkeit und Nachschmierung prüfen. Schmierstoffe nicht ohne Freigabe mischen.|Coincidir en viscosidad no implica aprobación del lubricante. Verificar especificación de aceite OEM, aditivos, espesante, consistencia NLGI, carga, sellos, límites de velocidad y temperatura, compatibilidad y relubricación. No mezclar lubricantes sin autorización.|黏度匹配不代表润滑剂获准使用。核实准确的 OEM 油品规范、添加剂、润滑脂稠化剂、NLGI 稠度、载荷、密封、转速及温度限值、相容性和补充润滑方式。未经批准不得混合润滑剂。
Estimated reference viscosity|ویسکوزیته مرجع تخمینی|Viscosité de référence estimée|Geschätzte Bezugsviskosität|Viscosidad de referencia estimada|估算参考黏度
Manufacturer reference viscosity|ویسکوزیته مرجع سازنده|Viscosité de référence fabricant|Hersteller-Bezugsviskosität|Viscosidad de referencia del fabricante|制造商参考黏度
Upper viscosity target (κ = 4)|حد بالای ویسکوزیته هدف (κ = 4)|Viscosité cible supérieure (κ = 4)|Obere Zielviskosität (κ = 4)|Viscosidad objetivo superior (κ = 4)|目标黏度上限 (κ = 4)
Mean diameter dₘ|قطر میانگین dₘ|Diamètre moyen dₘ|Mittlerer Durchmesser dₘ|Diámetro medio dₘ|平均直径 dₘ
Speed factor n dₘ|ضریب سرعت n dₘ|Facteur de vitesse n dₘ|Drehzahlkennwert n dₘ|Factor de velocidad n dₘ|转速因子 n dₘ
Viscosity-matched grades / classes|گریدها / رده‌های منطبق با ویسکوزیته هدف|Grades / classes compatibles en viscosité|Viskositätsgerechte Grade / Klassen|Grados / clases compatibles por viscosidad|黏度匹配等级 / 类别
No reference candidate meets the viscosity target. Check additional manufacturer-approved products.|هیچ‌یک از گزینه‌های مرجع با ویسکوزیته هدف منطبق نیست. سایر محصولات تأییدشده توسط سازنده را بررسی کنید.|Aucun candidat de référence n’atteint la viscosité cible. Vérifier d’autres produits homologués par le constructeur.|Kein Referenzkandidat erfüllt die Zielviskosität. Weitere vom Hersteller freigegebene Produkte prüfen.|Ningún candidato de referencia cumple la viscosidad objetivo. Comprobar otros productos aprobados por el fabricante.|无参考候选项满足目标黏度。请检查其他制造商批准的产品。
Product|محصول|Produit|Produkt|Producto|产品
Grade / class|گرید / رده|Grade / classe|Grad / Klasse|Grado / clase|等级 / 类别
Viscosity screen|ارزیابی ویسکوزیته|Critère de viscosité|Viskositätsprüfung|Cribado de viscosidad|黏度筛选
Below viscosity target|کمتر از ویسکوزیته هدف|Sous la viscosité cible|Unter Zielviskosität|Por debajo de la viscosidad objetivo|低于目标黏度
Above viscosity target|بیشتر از ویسکوزیته هدف|Au-dessus de la viscosité cible|Über Zielviskosität|Por encima de la viscosidad objetivo|高于目标黏度
Within viscosity target|در محدوده ویسکوزیته هدف|Dans la plage de viscosité cible|Im Zielviskositätsbereich|Dentro del intervalo de viscosidad objetivo|处于目标黏度范围
Custom datasheet entry|داده سفارشی از برگه مشخصات|Saisie de fiche technique personnalisée|Eigener Datenblatteintrag|Entrada personalizada de ficha técnica|自定义数据表条目
User entry — unverified|ورودی کاربر — تأیید نشده|Saisie utilisateur — non vérifiée|Benutzereingabe — ungeprüft|Entrada del usuario — no verificada|用户输入——未经核实
NLGI not assessed|قوام NLGI ارزیابی نشده|Consistance NLGI non évaluée|NLGI nicht bewertet|NLGI no evaluado|未评估 NLGI 稠度
Outside ISO VG bands|خارج از بازه‌های ISO VG|Hors des plages ISO VG|Außerhalb der ISO-VG-Bereiche|Fuera de los intervalos ISO VG|超出 ISO VG 黏度区间
Viscosity band only|صرفاً بازه ویسکوزیته|Plage de viscosité uniquement|Nur Viskositätsbereich|Solo intervalo de viscosidad|仅黏度区间
Lubricant screening basis|مبانی غربالگری روانکار|Base de présélection des lubrifiants|Grundlage der Schmierstoff-Vorauswahl|Base de preselección de lubricantes|润滑剂筛选依据
The screening range is 1 ≤ κ ≤ 4. The simplified viscosity-temperature relation is used only for interpolation between 40 and 100 °C, with ν100 ≥ 2 mm²/s. It is not an approval or full lubricant-selection model.|محدوده غربالگری 1 ≤ κ ≤ 4 است. رابطه ساده‌شده ویسکوزیته و دما تنها برای درون‌یابی بین 40 و 100 °C با ν100 ≥ 2 mm²/s به کار می‌رود. این روش تأییدیه یا مدل جامع انتخاب روانکار نیست.|La plage de présélection est 1 ≤ κ ≤ 4. La relation viscosité-température simplifiée sert uniquement à interpoler entre 40 et 100 °C avec ν100 ≥ 2 mm²/s. Ce n’est ni une homologation ni un modèle complet de sélection.|Der Vorauswahlbereich beträgt 1 ≤ κ ≤ 4. Die vereinfachte Viskositäts-Temperatur-Beziehung dient nur zur Interpolation zwischen 40 und 100 °C bei ν100 ≥ 2 mm²/s. Sie ist keine Freigabe oder vollständige Schmierstoffauswahl.|El intervalo de cribado es 1 ≤ κ ≤ 4. La relación viscosidad-temperatura simplificada solo permite interpolar entre 40 y 100 °C con ν100 ≥ 2 mm²/s. No es una aprobación ni un modelo completo de selección.|筛选范围为 1 ≤ κ ≤ 4。简化黏温关系仅用于 40–100 °C 插值，且 ν100 ≥ 2 mm²/s。它不是批准依据或完整选型模型。
Bearing Workbench is independently implemented for education, research and engineering training. The bundled SKF dataset is a pre-existing catalog extraction preserved with its source edition. Manufacturer catalog data remains subject to applicable rights and terms; users must obtain any required permissions for its intended use, reproduction or redistribution. Educational use does not replace required authorization. Verify historical ratings against the current product specification. Individual manufacturer product sheets were accessed on 28 December 2026. Catalog-derived rows are not independently validated against every original manufacturer table. Four duplicate SKF product-page entries remain separate alternate records. All manufacturer names are their owners’ trademarks; no affiliation or endorsement is claimed.|نرم‌افزار Bearing Workbench به‌صورت مستقل برای آموزش، پژوهش و تربیت مهندسی پیاده‌سازی شده است. مجموعه داده SKF موجود در نرم‌افزار، استخراجی پیشین از کاتالوگ است که همراه با مشخصات ویرایش منبع حفظ شده است. داده‌های کاتالوگ سازندگان تابع حقوق و شرایط مربوط هستند؛ کاربران باید مجوزهای لازم را برای نوع استفاده موردنظر، تکثیر یا بازتوزیع آن‌ها دریافت کنند. استفاده آموزشی جایگزین اخذ مجوزهای لازم نیست. ظرفیت‌های نامی تاریخی را با مشخصات فعلی محصول تطبیق دهید. برگه‌های مشخصات محصولات منفرد سازندگان در ۲۸ دسامبر ۲۰۲۶ بررسی شده‌اند. همه ردیف‌های استخراج‌شده از کاتالوگ به‌طور مستقل با تک‌تک جداول اصلی سازندگان اعتبارسنجی نشده‌اند. چهار رکورد تکراری صفحات محصولات SKF به‌صورت رکوردهای جایگزین و جداگانه حفظ شده‌اند. همه نام‌های سازندگان علائم تجاری متعلق به صاحبان آن‌ها هستند؛ هیچ ادعایی مبنی بر وابستگی یا تأیید از سوی آن‌ها وجود ندارد.|Bearing Workbench est développé indépendamment à des fins d’enseignement, de recherche et de formation en ingénierie. Le jeu de données SKF inclus est une extraction préexistante de catalogue conservée avec son édition source. Les données de catalogue des fabricants restent soumises aux droits et conditions applicables ; les utilisateurs doivent obtenir les autorisations nécessaires à l’utilisation, à la reproduction ou à la redistribution envisagées. L’usage pédagogique ne remplace pas les autorisations requises. Vérifier les charges nominales historiques par rapport aux spécifications actuelles du produit. Les fiches individuelles des fabricants ont été consultées le 28 décembre 2026. Les lignes issues des catalogues n’ont pas toutes été validées indépendamment par rapport à chaque tableau original du fabricant. Quatre entrées SKF en double issues de pages produit restent des enregistrements alternatifs distincts. Tous les noms de fabricants sont des marques de leurs propriétaires ; aucune affiliation ni approbation n’est revendiquée.|Bearing Workbench wurde unabhängig für Lehre, Forschung und Ingenieurausbildung entwickelt. Der enthaltene SKF-Datensatz ist ein bereits bestehender Katalogauszug, der zusammen mit seiner Quellenausgabe erhalten bleibt. Herstellerkatalogdaten unterliegen weiterhin den geltenden Rechten und Bedingungen; Nutzer müssen erforderliche Genehmigungen für die beabsichtigte Nutzung, Vervielfältigung oder Weiterverbreitung einholen. Bildungszwecke ersetzen keine erforderliche Genehmigung. Historische Tragzahlen mit aktuellen Produktspezifikationen abgleichen. Einzelne Hersteller-Produktdatenblätter wurden am 28. Dezember 2026 abgerufen. Katalogbasierte Zeilen wurden nicht unabhängig mit jeder ursprünglichen Herstellertabelle abgeglichen. Vier doppelte SKF-Produktseiteneinträge bleiben als separate alternative Datensätze erhalten. Alle Herstellernamen sind Marken ihrer Inhaber; eine Zugehörigkeit oder Unterstützung wird nicht behauptet.|Bearing Workbench se ha desarrollado de forma independiente para educación, investigación y formación en ingeniería. El conjunto de datos SKF incluido es una extracción previa de catálogo conservada con su edición de origen. Los datos de catálogo de fabricantes siguen sujetos a los derechos y condiciones aplicables; los usuarios deben obtener los permisos necesarios para el uso, reproducción o redistribución previstos. El uso educativo no sustituye las autorizaciones requeridas. Verificar las capacidades nominales históricas con las especificaciones actuales. Las fichas individuales de producto de los fabricantes se consultaron el 28 de diciembre de 2026. Las filas procedentes de catálogos no se han validado independientemente contra todas las tablas originales de los fabricantes. Cuatro entradas duplicadas de páginas de producto SKF se conservan como registros alternativos independientes. Todos los nombres de fabricantes son marcas de sus titulares; no se afirma afiliación ni respaldo.|Bearing Workbench 是独立开发的教育、研究及工程培训软件。内置 SKF 数据集来自既有目录数据提取，并保留来源版本。制造商目录数据仍受适用权利和条款约束；用户必须为预定使用、复制或再分发取得所需许可。教育用途不能替代必要授权。应根据现行产品规范核实历史额定值。各制造商的单独产品数据表于 2026 年 12 月 28 日访问。目录来源的数据行未逐项独立核对每一份制造商原始表格。SKF 产品页面的四条重复记录仍作为单独备选记录保留。所有制造商名称均为各自所有者的商标；本软件不声称与其有关联或获得其背书。
Engineering preview only. Verify catalog values, actual conditions, factors and applicable standards before machine selection or maintenance decisions. Not a certified selection or diagnostic system.|صرفاً نسخه پیش‌نمایش مهندسی است. پیش از تصمیم‌گیری درباره انتخاب تجهیزات یا نگهداری، مقادیر کاتالوگ، شرایط واقعی کارکرد، ضرایب و استانداردهای مربوط را بررسی کنید. این نرم‌افزار سامانه تأییدشده انتخاب یا عیب‌یابی نیست.|Version de prévisualisation technique uniquement. Vérifier les valeurs du catalogue, les conditions réelles, les facteurs et les normes applicables avant toute décision de sélection de machine ou de maintenance. Ce n’est pas un système certifié de sélection ou de diagnostic.|Nur technische Vorschau. Katalogwerte, tatsächliche Bedingungen, Faktoren und geltende Normen vor der Maschinenauswahl oder Instandhaltungsentscheidung prüfen. Kein zertifiziertes Auswahl- oder Diagnosesystem.|Solo versión preliminar de ingeniería. Verificar valores de catálogo, condiciones reales, factores y normas aplicables antes de decisiones de selección de máquinas o mantenimiento. No es un sistema certificado de selección o diagnóstico.|仅供工程预览。选择设备或进行维护决策前，应核实目录数值、实际条件、相关系数及适用标准。本软件不是经过认证的选型或诊断系统。`;
const dictionary=new Map(rows.split('\n').map(line=>{const [key,...values]=line.split('|');return [key,values];}));
const selector=document.getElementById('language');
const scope=document.getElementById('languageScope');
const originals=new WeakMap();
const placeholders=new Map([...document.querySelectorAll('input[placeholder]')].map(el=>[el,el.getAttribute('placeholder')]));
const eligible='#nav button,.nav-group,.identity small,.online,.breadcrumb,.intro,.overview,.panel h2,.panel h3,.panel label,.panel button:not(.pick),.pagination button,thead th,.metric small,.metric-list small,.detail .empty,.output .empty,.output .note,#lifeIdentity,.localized-note,.localized-text,.localized-family,.panel select option,#print,#languageScope,#languageLabel';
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
  if(!parent||!parent.closest(eligible)||(parent.closest(excluded)&&!parent.closest('.localized-note')))continue;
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
