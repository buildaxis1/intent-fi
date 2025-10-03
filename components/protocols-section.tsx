export function ProtocolsSection() {
  const protocols = [
    { name: "Uniswap", logo: "🦄" },
    { name: "Aave", logo: "👻" },
    { name: "Lido", logo: "🏛️" },
    { name: "Pendle", logo: "🔺" },
    { name: "Curve", logo: "🌊" },
    { name: "Compound", logo: "🏦" },
    { name: "MakerDAO", logo: "⚡" },
    { name: "Balancer", logo: "⚖️" },
  ]

  return (
    <section className="py-24 border-t border-border">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Integrated with <span className="text-primary glow-green-text">Top Protocols</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Access the best DeFi protocols through a single, unified interface
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {protocols.map((protocol) => (
            <div
              key={protocol.name}
              className="flex flex-col items-center justify-center p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:glow-green group"
            >
              <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{protocol.logo}</div>
              <p className="font-semibold text-sm">{protocol.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
