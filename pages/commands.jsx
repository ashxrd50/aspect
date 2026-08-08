import Link from "next/link";

export default function Commands() {
  const commands = [
    { cmd: "/yardım", desc: "Tüm komutları listeler", icon: "fa-question-circle" },
    { cmd: "/davet", desc: "Botu sunucuna davet et", icon: "fa-link" },
    { cmd: "/ping", desc: "Bot gecikmesini gösterir", icon: "fa-signal" },
    { cmd: "/istatistik", desc: "Bot istatistiklerini gösterir", icon: "fa-chart-bar" },
    { cmd: "/ban", desc: "Bir kullanıcıyı sunucudan yasaklar", icon: "fa-ban" },
    { cmd: "/kick", desc: "Bir kullanıcıyı sunucudan atar", icon: "fa-user-slash" },
    { cmd: "/mute", desc: "Bir kullanıcıyı susturur", icon: "fa-microphone-slash" },
    { cmd: "/unmute", desc: "Kullanıcının susturmasını kaldırır", icon: "fa-microphone" },
    { cmd: "/warn", desc: "Kullanıcıya uyarı verir", icon: "fa-exclamation-triangle" },
    { cmd: "/uyarılar", desc: "Kullanıcının uyarılarını listeler", icon: "fa-list" },
    { cmd: "/temizle", desc: "Belirtilen miktarda mesajı siler", icon: "fa-trash" },
    { cmd: "/rol-ver", desc: "Kullanıcıya rol verir", icon: "fa-user-tag" },
    { cmd: "/rol-al", desc: "Kullanıcıdan rol alır", icon: "fa-user-minus" },
    { cmd: "/bilgi", desc: "Kullanıcı veya sunucu bilgisi gösterir", icon: "fa-info-circle" },
    { cmd: "/avatar", desc: "Kullanıcının avatarını gösterir", icon: "fa-image" },
    { cmd: "/anket", desc: "Anket oluşturur", icon: "fa-poll" },
    { cmd: "/zar", desc: "Zar atar", icon: "fa-dice" },
    { cmd: "/sahte-para", desc: "Para atma simülasyonu", icon: "fa-coins" },
  ];

  return (
    <>
      <div>
        <div className="flex w-full justify-center mb-6">
          <img width="120" src="/img/aspectlogo.png" className="rounded-3xl shadow-2xl shadow-amber-600/40 ring-4 ring-amber-500/30" />
        </div>
        <p className="text-3xl font-extrabold text-white text-center mb-1">
          <i className="fal fa-terminal text-amber-400 mr-2" />
          Bot Komutları
        </p>
        <p className="text-white/50 text-sm text-center mb-8">
          Aspect Bot'un tüm komutlarını aşağıdan inceleyebilirsin.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
          {commands.map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-white/5 hover:bg-white/10 transition duration-200 rounded-2xl px-5 py-4 border border-white/10">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                <i className={`fa ${item.icon} text-amber-400 text-sm`} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{item.cmd}</p>
                <p className="text-white/40 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="animateHeader mt-6 flex flex-wrap items-center justify-center gap-4">
          <Link href={"https://discord.com/oauth2/authorize?client_id=1254412049883332659&permissions=8&integration_type=0&scope=bot+applications.commands"}>
            <a className="flex items-center px-6 justify-center gap-x-2 shadow-lg shadow-amber-600/20 rounded-2xl py-4 font-semibold bg-gradient-to-bl from-amber-700 to-amber-500 hover:opacity-80 transition duration-200 text-white">
              <i className="fab fa-discord mr-1" /> Aspect'i Ekle
            </a>
          </Link>
          <Link href={"https://discord.gg/nfW4s343z6"}>
            <a className="px-6 flex items-center justify-center gap-x-2 shadow-lg shadow-amber-600/20 rounded-2xl py-4 font-semibold border border-amber-500/40 hover:bg-amber-500/10 transition duration-200 text-white">
              <i className="fab fa-discord mr-1" /> Destek Sunucusu
            </a>
          </Link>
        </div>
      </div>
      <div className="py-20"></div>
    </>
  );
}
