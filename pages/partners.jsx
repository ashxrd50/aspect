export default function Partners() {

    return (
        <>
            <div className="w-full my-10 text-center">
              <div className="flex w-full justify-center mb-6">
                <img width="120" src="/img/aspectlogo.png" className="rounded-3xl shadow-2xl shadow-amber-600/40 ring-4 ring-amber-500/30" />
              </div>
                <h1 className="py-4 animateHeader text-4xl font-extrabold text-center text-white">
                    <i className="fal fa-handshake text-amber-400 mr-2" />
                    Ortaklar
                </h1>
                <p className="text-white/50 text-sm">Aspect Bot'un gururlu ortakları</p>
            </div>

            <div className="lg:max-w-screen-lg mt-6 mx-auto">
                <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-2xl border border-white/10 border-dashed text-center px-6">
                    <img src="/img/86637-diamond.png" width="64" className="rounded-2xl mb-4 opacity-60" />
                    <p className="text-white text-xl font-semibold mb-2">Henüz Aktif Ortaklığımız Bulunmamaktadır</p>
                    <p className="text-white/40 text-sm max-w-md">
                        Ortaklık tekliflerimiz mevcuttur. Sunucunuzla iş birliği yapmak için destek sunucumuzdan bizimle iletişime geçebilirsiniz.
                    </p>
                    <a
                        href="https://discord.gg/nfW4s343z6"
                        target="_blank"
                        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold bg-gradient-to-r from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white shadow-lg shadow-amber-600/30"
                    >
                        <i className="fab fa-discord" /> Ortaklık Teklifi Ver
                    </a>
                </div>
            </div>

            <div className="py-10"></div>
        </>
    );
};
