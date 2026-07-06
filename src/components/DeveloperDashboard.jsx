function DeveloperDashboard() {
  return (
    <section className="mx-auto max-w-3xl rounded-2xl border border-forge-steel bg-forge-char">
      <div className="flex items-center justify-between border-b border-forge-steel/60 px-6 py-4">
        <h2 className="font-display text-sm font-bold uppercase tracking-wider text-forge-ivory">
          Forge Log
        </h2>
        <span className="text-xs font-medium text-forge-ash">
          Last 3 sessions
        </span>
      </div>

      <table className="w-full text-left text-sm">
        <thead>
          <tr className="text-xs uppercase tracking-wider text-forge-ash">
            <th className="px-6 py-2 font-medium">Date</th>
            <th className="px-6 py-2 font-medium">Language</th>
            <th className="px-6 py-2 font-medium">WPM</th>
            <th className="px-6 py-2 font-medium">Accuracy</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-forge-steel/60 hover:bg-forge-steel/20 transition-colors">
            <td className="px-6 py-3 text-forge-ivory">Jun 29</td>
            <td className="px-6 py-3 font-mono text-forge-ash">cpp</td>
            <td className="px-6 py-3 font-mono font-semibold text-forge-ember">
              78
            </td>
            <td className="px-6 py-3 font-mono text-forge-ash">97%</td>
          </tr>
          <tr className="border-t border-forge-steel/60 hover:bg-forge-steel/20 transition-colors">
            <td className="px-6 py-3 text-forge-ivory">Jun 27</td>
            <td className="px-6 py-3 font-mono text-forge-ash">python</td>
            <td className="px-6 py-3 font-mono font-semibold text-forge-ember">
              82
            </td>
            <td className="px-6 py-3 font-mono text-forge-ash">95%</td>
          </tr>
          <tr className="border-t border-forge-steel/60 hover:bg-forge-steel/20 transition-colors">
            <td className="px-6 py-3 text-forge-ivory">Jun 24</td>
            <td className="px-6 py-3 font-mono text-forge-ash">java</td>
            <td className="px-6 py-3 font-mono font-semibold text-forge-ember">
              71
            </td>
            <td className="px-6 py-3 font-mono text-forge-ash">98%</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

export default DeveloperDashboard;
