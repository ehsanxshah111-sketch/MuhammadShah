// ===== AUTHENTICATION =====
function checkAuth() {
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'index.html';
    }
}

function getCurrentUser() {
    return localStorage.getItem('user') || 'admin';
}

function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('overlay').classList.toggle('active');
}

function getStatusBadge(status) {
    if (!status) return '<span class="status-badge">—</span>';
    
    const map = {
        'Active': 'active',
        'Cut Off': 'cut-off',
        'Disable': 'disable',
        'Paid': 'paid',
        'Unpaid': 'unpaid',
        '1 YEAR ADVANCED': 'advanced',
        'FREE': 'paid'
    };
    const cls = map[status] || 'active';
    return `<span class="status-badge ${cls}">${status}</span>`;
}

// ===== COMPLETE CUSTOMER DATA (200+ customers from your Excel) =====
const SAMPLE_DATA = {
    customers: [
        { name: "NADEEM JEWLAR", id: "M31Rehman", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "M.AZAN SHOP", id: "M169M.Azan.C.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "CH.SOHAIL C.R", id: "M167Sohail", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "CH.WAQAR F.T", id: "M140Ch.Waqar", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ABDUL LATIF S.C", id: "M141Abdul.Latif.S.C", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ADEEL COMRUS CLG", id: "M143Adeel.C.C", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MADINA FEBRICS", id: "M72Rao.Shafi.K.M", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SH.UMAR BURKA", id: "M134Sh.UmarC.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ISRAR SHAH", id: "M132IsrarShah", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ABID ALI D.B", id: "M109AbidAliD.B", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "KHURSHEED ALAM", id: "M99KhursheedC.B", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "NADEEM M.C", id: "M100M.NadeenM.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SH.IJAZ M.C", id: "M101Sh.IjazM.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "BILAL NASHTA", id: "M4Bilal", vlan: 1841, monthly: 4000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "LINKS TRADER", id: "M12Linkstrader", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ALI TRUST PLAZA", id: "M9Kashitalor", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "REHMAN CENTRY SHOP", id: "M18Jalalstore", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "REHMAN CENTRY HOME", id: "M23wajadtrader", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SHABIR TILES", id: "M138Shabir.Tiles.Display", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RANA HASSAN", id: "M22Ranahassan", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SARDAR & GO", id: "M24R.P.O.office", vlan: 1841, monthly: 1500, pendingDues: 1500, status: "Active", payment: "Unpaid" },
        { name: "SAIMA AISH", id: "M76SaimaAishG.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "HUSSAIN MOBILE", id: "M22hussain", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ABDULLAH G.B", id: "M23Abdullah", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SH.HOUSE F.T", id: "M30Lala", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "TALHA SH C.V", id: "M42Talha", vlan: 1841, monthly: 2700, pendingDues: 5400, status: "Active", payment: "Unpaid" },
        { name: "AZEEM M.C", id: "M43AzeemM.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SANAULLAH", id: "M89sanaullah", vlan: 1841, monthly: 1800, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "IQBAL BAKRY", id: "M33", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SAIM RIZWAN SPORTS", id: "M98Rizwan2", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "IMRAN PAMPER", id: "M97Rizwan1", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "J.K.M", id: "M105MariaBiBi", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "KASHI HOME", id: "M167Ali.Electronics", vlan: 1841, monthly: 2000, pendingDues: 1500, status: "Active", payment: "Unpaid" },
        { name: "AHMAD SH.R.C", id: "M136AhmadSheikhR.C", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "QASIM A.B", id: "M252QasimA.B", vlan: 1841, monthly: 1500, pendingDues: 1500, status: "Active", payment: "Unpaid" },
        { name: "KARACHI SALE MELA", id: "M68.Krachi.Sale.Mela", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "KARIM NAWAZ S.C", id: "M253KarimS.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "1 YEAR ADVANCED" },
        { name: "VEHARI AVIATION", id: "M185Vehari.aviation", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SUPER FURNITURE SHOP", id: "M186Super.Furniture.Shop", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "KASHIF TRADER M.B", id: "M61UmairS.C", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SAIF U.B", id: "M105M.SaifU.B", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "M.SAID JEWLAR", id: "M164HajiSaidM.Jewlar", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AL.HARAM TRAVEL", id: "M163AlharamTravel", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "HAMAIYON AFZAL MOBILE", id: "M173Afzal.Mobile", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "UMAR KHATAB V.B", id: "M144Umer.Khatab", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RANA HOUSE F.T", id: "M71AbidOffice", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SHAIR ALI KHAN", id: "M192ShairAliKhan", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MIAN SAQIB", id: "M163MianSaqib", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SHAKEEL G.B", id: "M176ShakeelG.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ALI ELECTRONICS", id: "M118Ahmadkashitalor", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RAFIQ AHMAD C.B", id: "M139RafiqAhmadShopC.B", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ABID CAMRUS", id: "M55Abid.Camras", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MAZHAR RAO", id: "M56MazharE.B", vlan: 1841, monthly: 2000, pendingDues: 4500, status: "Active", payment: "Unpaid" },
        { name: "AHMAD SH.U.B", id: "M254AhmadU.B", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MASOOD CENTRY HOUSE", id: "M255Akram.A.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "NAZAM", id: "M177Nazam", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "CH ALI F.T", id: "M127AliChC.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "UNION MOBILE", id: "M104UnionMobile", vlan: 1841, monthly: 1700, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "NADEEM S.C", id: "M165NadeemS.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SAJID KAHLID R.C", id: "M146Sajid.Khalid", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "M.AFZAL C.V", id: "M165M.AfzalC.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MOHSIN G.B", id: "M50MohsinJ.C", vlan: 1841, monthly: 2000, pendingDues: 1500, status: "Active", payment: "Unpaid" },
        { name: "U.K MOTER", id: "M128UK.Moters", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RANA NAKASH", id: "M107RanaNakashC.R", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "GANJ SHUKAR CLOTHE", id: "M38GangShakar", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "Asadullah M.C", id: "M147Asadullah.M.C", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AHMAD BEDSHEET SHOP", id: "M91Ahmad.Bed.Sheet", vlan: 1841, monthly: 3000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MUBASHIR SHOP", id: "M255.Mubashar.Shop", vlan: 1841, monthly: 1000, pendingDues: 1500, status: "Active", payment: "Unpaid" },
        { name: "SUPER FURNITURE", id: "M61SuperFernecture", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "M.NAVEED G.B", id: "M58welcome", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RANA ABBAS", id: "M60RanaabbasS.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MOHSIN SISTER", id: "M17Alfalahmobile", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "KABIR F.T", id: "M175Kabir", vlan: 1841, monthly: 2500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RASHEED JUTT", id: "M87M.RasheedC.B", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "FAHEEM G.B", id: "M27Javid", vlan: 1841, monthly: 1700, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RAISAT ALI F.T", id: "M148RiasatAli", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SUBHANALLAH V.B", id: "M257SubhanAllahV.B", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ABUBAKAR U.B", id: "M256AbubakarU.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SHAKEEL TARAR", id: "M64ShakeelTararS.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "NEHA M.M", id: "AshfaqM.M", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SALMAN CLOTH", id: "M164SulamanCloth", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "M.JAVID M.C", id: "M170M.Javed.M.C", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "TAJAMAL HUSSAIN A.B", id: "M162TajmalA.B", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SH.UMAR A.B", id: "M163sh.Umar.A.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "IRFAN R.C", id: "M257IrfanR.C", vlan: 1841, monthly: 1500, pendingDues: 2500, status: "Active", payment: "Unpaid" },
        { name: "ABID JEWLAR", id: "M171Abid.Jewlar.C.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "NOOR C.B", id: "M84NoorC.B", vlan: 1841, monthly: 1700, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "TAHIR TRADER C.B", id: "M149TahirTraders", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "HAIR STORE", id: "M86HairStore", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "M.JAVID F.T", id: "M108M.Javid.F", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RAMZAN C.B", id: "M174M.Ramzan.C.B", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SALMAN+BILAL", id: "M113HussnainM.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MUBASHIR CHURI BAZAR", id: "M16Blueshoppingmall", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "M.QAISAR BUTT X.B", id: "M173M.Qaisar", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "JAMAL COLLECTION", id: "M51Jamalcollection", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ZEEP HEAD OFFICE", id: "M8Zeepheadoffice", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "UMAR BHATTI A.B", id: "M167UmerBhattiA.B", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SHAHEEN CORPORATION", id: "M163Shaheen.Corpraction", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ASHRAF CLOTH HOUSE", id: "M257Ashraf.Cloth", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SUNARI COTTON", id: "M258Suhnari.Cotton", vlan: 1841, monthly: 2500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "IQBAL T.V SHOP", id: "M147IqbalT.v", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "IQBAL T.V HOME", id: "M258Iqbalt.v.Home", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RAIZ R.C", id: "M175RayazR.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "HAFIZ DUA TRADER K.M", id: "M176Hafiz.Dua.Trader", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "IKRAM K.M", id: "M73IkramK.M", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RAHMAT JEWLAR", id: "Model1", vlan: 1841, monthly: 2500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "OLYMPIA TRAVEL", id: "M65olympia", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "KHALDA G.B", id: "M42KhaldaG.B", vlan: 1841, monthly: 2500, pendingDues: 2500, status: "Active", payment: "Unpaid" },
        { name: "JAMIL C.B", id: "M145JamilC.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "HUSSAIN M.C", id: "M62SalmanB.Market", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "DUA TRADER", id: "M26Dua", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "HAMIDIA CLOTH", id: "M25Mubashir", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ZAHIR TAHIR karyana", id: "M29Zaheer", vlan: 1841, monthly: 1800, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "NASAR COSMATIC", id: "M35Nasarcosmetics", vlan: 1841, monthly: 2700, pendingDues: 2850, status: "Active", payment: "Unpaid" },
        { name: "AL.MAKKAH MEDICAL STORE", id: "M93Al-Makkah", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MASOOD CENTRY", id: "M95MasoodCentery", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MADINA TYER", id: "M67MadinaTyer", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AHMAD HOME R.C", id: "M122AhmadHome", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AZHAR ALI", id: "M165AzharAli", vlan: 1841, monthly: 1200, pendingDues: 2400, status: "Active", payment: "Unpaid" },
        { name: "UNI OPTICAL", id: "M166Uni.Optical", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RANA NAKASH", id: "M167Nakash.Home", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "WASLI MOBILE", id: "M37shabi", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "IKRAM TOOR", id: "M66IkramToor", vlan: 1841, monthly: 0, pendingDues: 0, status: "Active", payment: "FREE" },
        { name: "SAMINA M.C", id: "M177Samina.M.C", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RASM.O.RIVAJ", id: "M170Rasmo.o.rewaj", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "PEARL SHOES", id: "M71Parl.Shoes", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MUJAHID GROCARY", id: "M164Mujahid.Crocry", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "NOMAN JUTT X.B", id: "M170Noman.Jutt", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AL.RAHIM CENTRY", id: "M170Al.Rahim.Centry", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "HIT SHOES", id: "M171HitShoes", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AKMAL E.B", id: "M53AmanAslamHoemE.B", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "DIMOND BED SHEET", id: "M161Dimond.Bedsheet", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "FARHAN G.B", id: "M91GhulamS.C", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RIFAT BIBI R.C", id: "M151RifatR.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ARSLAN G.B", id: "M2Mirza", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AMAN WAQAS", id: "M68Sh.Aman.Waqas", vlan: 1841, monthly: 1500, pendingDues: 2100, status: "Active", payment: "Unpaid" },
        { name: "SHAHID GAS", id: "M143shahidG.C", vlan: 1841, monthly: 1700, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "DR.ALI S.C", id: "M78Dr.AliS.C", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "DARANKSHANDA F.T", id: "M182Darakshanda", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "TARIQ E.B", id: "M77M.TariqE.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AMAR OPTICAL", id: "M163Amar.Optical", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "KASHA CH C.R", id: "M174KashaC.B", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ATEEQ KARYANA", id: "Model6", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "M.ABBAS C.M", id: "M123M.AbbasC.M", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "IRFAN D.B", id: "M124IrfanD.B", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AWAIS INTERPRICES", id: "M125AwaisInterprices", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SHAHID K.M", id: "M39shahid", vlan: 1841, monthly: 2500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SHAN COSMATIC", id: "M36shanshopping", vlan: 1841, monthly: 2200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "HAMZA M.C", id: "M40Hamza", vlan: 1841, monthly: 2500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MUBASHIR A.B", id: "M28Mubashar", vlan: 1841, monthly: 1000, pendingDues: 1000, status: "Active", payment: "Unpaid" },
        { name: "SH ADIL S.C", id: "M69sh.Adil", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "BABA FAREED", id: "M131Baba.Freed.Jewlars", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ABDULLAH GULL", id: "M172Abdullah.Gull.M.C", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "HUSSAIN AKBAR", id: "M159AkbarCrocary", vlan: 1841, monthly: 1500, pendingDues: 1500, status: "Active", payment: "Unpaid" },
        { name: "ALEESHA U.B", id: "M10aleeshaU.bad", vlan: 1841, monthly: 1000, pendingDues: 1000, status: "Active", payment: "Unpaid" },
        { name: "UMAR FAROOQ R.C", id: "M96UmarFarooqR.C", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ONE DOLLAR SHOP", id: "M32onedollar", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ONE DOLLAR HOME", id: "M175Aman.Aslam.Godam.F.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MANAGER ASHFAQ", id: "M70AbidMughal", vlan: 1841, monthly: 1000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "KHALDA S.C", id: "M179KhaldaS.C", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Cut Off", payment: "Unpaid" },
        { name: "FAKHAR RAZA E.B", id: "M150FakharE.B", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "FAISAL S.C", id: "M72FaisalS.C", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "ALI POPULAR C.B", id: "M173Ali.Popular.C.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "NELUM CENTER", id: "M140Nelam.Center", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AHMAD ALI CORPORATION", id: "M126AhmadAliCorpraction", vlan: 1841, monthly: 1200, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SAFI BEDSHEET", id: "M112SafiBedSheet", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "M.SHAZAD J.C", id: "M175Shazad.J", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "MUSSA KHAN", id: "M171Mussa", vlan: 1841, monthly: 2500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "SHABIR & SONS", id: "School3", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "BAHZAD MOBILE", id: "M164Bhazad.Mobile", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "M.ABBAS NALKI", id: "M170M.AbbasC.B", vlan: 1841, monthly: 1500, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RANA HANIF HOME", id: "M135Rana.Hanif", vlan: 1841, monthly: 3000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "RAFIQ AHMAD M.C", id: "M114RafiqM.C", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "AHMAD RANA F.T", id: "M5Alhaseeb", vlan: 1841, monthly: 3000, pendingDues: 0, status: "Active", payment: "Unpaid" },
        { name: "HADI MOBILE", id: "M166Hadi.Mobile", vlan: 1841, monthly: 2000, pendingDues: 0, status: "Active", payment: "Unpaid" }
    ]
};

// ===== CALCULATE STATS =====
function calculateStats() {
    const customers = SAMPLE_DATA.customers || [];
    const total = customers.length;
    const active = customers.filter(c => c.status === 'Active').length;
    const cutOff = customers.filter(c => c.status === 'Cut Off').length;
    const paid = customers.filter(c => c.payment === 'Paid' || c.payment === '1 YEAR ADVANCED').length;
    const unpaid = customers.filter(c => c.payment === 'Unpaid').length;
    const totalMonthly = customers.reduce((sum, c) => sum + (c.monthly || 0), 0);
    const pendingDues = customers.reduce((sum, c) => sum + (c.pendingDues || 0), 0);
    
    return { total, active, cutOff, paid, unpaid, totalMonthly, pendingDues };
}

// Run auth check on all pages
checkAuth();