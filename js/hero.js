function Tilt3D() {
  const ref = useRef(null);
  const t = useRef({ x: 0, y: 0, cx: 0, cy: 0 });
  useEffect(() => {
    let raf;
    const onMove = e => {
      const r = ref.current.getBoundingClientRect();
      t.current.x = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 2;
      t.current.y = ((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 2;
    };
    const tick = () => {
      const s = t.current;
      s.cx += (s.x - s.cx) * 0.08; s.cy += (s.y - s.cy) * 0.08;
      if (ref.current) ref.current.style.transform = `rotateY(${s.cx * 22}deg) rotateX(${-s.cy * 18}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  const code = [
    ["const", " dev = {"], ["  name:", " 'Mark',"], ["  stack:", " ['React','Node','TS'],"],
    ["  coffee:", " Infinity,"], ["  status:", " 'Open to work'"], ["};", ""],
  ];
  return html`
    <div class="scene w-full flex items-center justify-center h-[440px] md:h-[520px]">
      <div ref=${ref} class="p3d relative w-[300px] sm:w-[340px] h-[380px]" style=${{ willChange: "transform" }}>
        <div class="absolute -inset-10 rounded-full blur-3xl opacity-40" style=${{ background: "radial-gradient(circle,var(--acc),transparent 65%)", transform: "translateZ(-80px)" }}></div>
        <div class="hero-code-card absolute inset-0 rounded-3xl p-6 flex flex-col" style=${{ background: "linear-gradient(160deg,rgba(39,39,42,.9),rgba(15,15,18,.95))", border: "1px solid var(--line)", boxShadow: "0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(139,92,246,.25)" }}>
          <div class="flex gap-2 mb-5"><span class="w-3 h-3 rounded-full bg-red-400/80"></span><span class="w-3 h-3 rounded-full bg-yellow-400/80"></span><span class="w-3 h-3 rounded-full bg-green-400/80"></span></div>
          <div class="mono text-[13px] leading-7 p3d" style=${{ transform: "translateZ(40px)" }}>
            ${code.map(([a, b], i) => html`<div key=${i}><span style=${{ color: i === 0 ? "#C4B5FD" : "#22D3EE" }}>${a}</span><span class="text-zinc-300">${b}</span></div>`)}
          </div>
          <div class="mt-auto flex items-center gap-3 p3d" style=${{ transform: "translateZ(60px)" }}>
            <div class="w-12 h-12 rounded-2xl grid place-items-center text-lg font-bold" style=${{ background: "linear-gradient(135deg,var(--acc),var(--acc2))" }}>M</div>
            <div><div class="font-semibold leading-tight">Mark Developer</div><div class="text-xs text-zinc-400">Web Developer / Web Application Developer</div></div>
          </div>
        </div>
        <div class="absolute -top-8 -right-10 sm:-right-14 p3d float" style=${{ transform: "translateZ(120px)" }}>
          <div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div>
        </div>
        <div class="absolute -bottom-6 -left-8 sm:-left-12 p3d float2" style=${{ transform: "translateZ(110px)" }}>
          <div class="hero-float-badge mono text-xs px-4 py-2 rounded-xl" style=${{ background: "rgba(9,9,11,.85)", border: "1px solid rgba(139,92,246,.5)", boxShadow: "0 0 24px rgba(139,92,246,.35)" }}>${"<React />"}</div>
        </div>
        <div class="absolute top-24 -left-10 sm:-left-14 p3d float" style=${{ transform: "translateZ(90px)" }}>
          <div class="hero-float-badge mono text-xs px-3 py-1.5 rounded-lg text-cyan-300" style=${{ background: "rgba(9,9,11,.85)", border: "1px solid rgba(34,211,238,.4)" }}>Node.js</div>
        </div>
      </div>
    </div>`;
}

function Hero() {
  const reduceMotion = useReducedMotion();
  return html`
    <${motion.section} id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden"
      initial=${reduceMotion ? false : { opacity: 0, y: 32 }}
      animate=${{ opacity: 1, y: 0 }}
      transition=${{ duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}>
      <div class="grid-bg absolute inset-0"></div>
      <div class="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full blur-3xl opacity-25" style=${{ background: "var(--acc)" }}></div>
      <div class="relative max-w-6xl mx-auto px-5 w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div class="order-2 md:order-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono inline-flex items-center gap-2 text-xs px-3.5 py-1.5 rounded-full text-violet-200" style=${{ border: "1px solid rgba(139,92,246,.45)", background: "rgba(139,92,246,.1)" }}>
              <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>React • Web Developer | Web Application Developer
            </span>
            <span class="font-mono inline-flex items-center gap-2 text-[11px] px-3 py-1.5 rounded-full text-emerald-200" style=${{ border: "1px solid rgba(52,211,153,.35)", background: "rgba(16,185,129,.08)" }}>
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>Available for Co-op Internship
            </span>
          </div>
          <h1 class="hero-title grad mt-6 text-5xl sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight">Welcome to My Portfolio</h1>
          <div class="font-mono mt-4 text-lg text-cyan-300">$ <${Typed}/></div>
          <p class="mt-6 max-w-lg text-zinc-400 text-lg leading-relaxed">
            I build interactive web experiences and turn ideas into real-world applications — from pixel-sharp interfaces to scalable back-ends that just work.
          </p>
          <div class="mt-9 flex flex-wrap gap-4">
            <a href="#portfolio" class="glow-btn rounded-full px-7 py-3 font-semibold text-white">View Projects</a>
            <a href="#contact" class="ghost-btn rounded-full px-7 py-3 font-semibold">Contact Me</a>
            <a href="resume.html" class="ghost-btn rounded-full px-7 py-3 font-semibold">View Resume / CV</a>
          </div>
          <div class="mt-10 flex items-center gap-3 text-zinc-400">
            <a href="https://github.com/landmark-168" target="_blank" rel="noopener" aria-label="GitHub" class="ghost-btn w-11 h-11 rounded-full grid place-items-center"><${Icon} d=${GH}/></a>
            <a href="mailto:korawitsutthitham1@gmail.com" aria-label="Email" class="ghost-btn w-11 h-11 rounded-full grid place-items-center"><${Icon} d=${MAIL}/></a>
            <span class="mono text-xs ml-2">korawitsutthitham1@gmail.com</span>
          </div>
        </div>
        <div class="order-1 md:order-2 min-w-0"><${LanyardWrap}/></div>
      </div>
    <//>`;
}

const PHOTO = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAFUASwDASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAAAQACAwQFBgcI/8QAPhAAAQMCBAMECQMCBQQDAAAAAQACAwQRBRIhMQZBURMiYXEHFDJCgZGhsdFSwfAj4RUzQ2LxCCRTchaCov/EABsBAAIDAQEBAAAAAAAAAAAAAAABAgMGBQQH/8QAMBEAAgEDAwIEBQQDAQEAAAAAAAECAwQRBSExEkEGEyJRMmFxgaEUkbHRNELh8PH/2gAMAwEAAhEDEQA/AGgI5UQEbL6rgwgLIgao7JIDIEUcqIamIQakBlTgilkWRtrpWTrJJBkblHRCyekjIDQEbaclFLV08H+bNGz/ANnAKGPF6CR+RlZA53TOFW60E8OSJqEnukXLJIB4IvcW6rBxziiGhY6Klc2WoOlxq1vn1VdxdU6EOuo8InRoTqy6YI1q/EqXDYjJUzNYOQ5nyC47FeMaqqJjpL08XX3j+Fg1dZLUyumnkdJId3OKoyVFyQCNNfJY2+12rWzGl6Y/k0lppVOl6qm7/BedUve4vc8ucTqXG5Kgke7e6zpKp7j3ToovWZQQXZh4riNtvLOssLgvmoLSRsnNrXtH6mqoyRrxcP35p1tb8+rUgNyg4iraQjsKl7QPccbg/ArsMI4xpK0Niq7U8+1z7Dvjy+K80a5xNiwPHho5TRzEaaub47hdGz1SvbP0vK9meK5sKNdbrD90ezAhwBBuDzSXm2C8T1eF2a13b053jcdvI8l3mE41SYvFmppO8Pajdo5q2NjqtG6WFtL2M1d6fVt93uvcupWT7IZQunk8I2ybZPIIS3TAhsbpEWUhCFinkZGQgQpC1NypgMsgQnkIEXUGMjsknEIWUWMmDUsqdsla6nkiNsiAnZUrJ5AACNkbJJCEkkAnW0sgAeQRsALpaNFzbRctj/F7Yc1NhxD5NnTbhvl1Xlurunbw66jLqFvOvLpgjWxbHaPCGf1XZpSLtib7R/C47EOJ6/ES5rXmGI+4w2+Z5rIlkklkc+VzpHkkuc463QF3W7wb06rHX2r1rh4i+mJp7TTKdFZlux7nvcbuJJ8dSUMzv4EC4DVxt0zHKo31DWgkdkfJ64/Vl5Z08YJ/XpImkGV2XmA87eSoT4w15ysHOwVaunPJwI8DdZ8EgEoPQ6XRKbfLIpJcI15nuyhove/JVXyuyluthqc2imkqWkanfomPDY26kZSL2KjgeSoXm5vb4pB+veJF+uymqocrgBYEAXtsSd/uq7btOun2KQyYMBFyCCeYUrA9o7pDh0G/yTYyG6gBoPxBVljWOte7HbgjVpQBD25ce9qd9fyp2zMlFnaO/VzRexsvtAAn5FQvpHxdQDtzCaAmOaM5iQ9vNzBY/EKzR1z4JmyxSuje092RuhHmqEcz4XAG+i0I4IalgdGckg+Th4qyLaeVyJpNYZ3OBcYx1GWnxHLHLsJR7LvPoV1IsRcWIPMLyWjY2Qdm85XbWJ2XWYFjUmHAU9S4yUw9lwN8n9vBafTdaeVTuH9/7M/f6UknUoft/R1tkCL+aLHNkaHsIc0i4I5o2WoTzuZ/gjPigpHC6YW2UsgNKadE9CyBjct0wiyl2TSEMZGU1PcE1QYyeyNkgLp4bopkcjEcpUlgklkWRoCVgnWSsjIDbapbJ1tFy/GPEHqMXqFO7+vIO+4H2G/krzXVzC3pupPhF1vQlWmoR7mdxRxHJVyvoaN9oWmz3tPtnp5fdcs+R18sRJdsXfhPbmNyduY/cqu+W3eabN/VsSsDdXU7ibqT/wDhs7e3hQgoRHPcYIwyR13bnMb2UNzIbNcWNvYkb/NQ5Lvu45AebtSVapGgnuggjS9v5ZeRnoHMbG2zYIQ9/wCpwv8AdOmgmcCHNjPW0dz81Z7dsQBt3uQBuR5qOasqHXaNG8wTb97qIzDrKOVhJEMoB27lgqbHDNd1/gtGokkF9X+QuQs55Ln65vihkC/HCC4ntG/EW0sjKC1zQ4XzgAWOijjc52VzRe7QNBzH8CeXte0X0Lb7jVGSWAdrnkeAbhxJH1QbG52obccyOXn0Rjjc0Bwdl6EpNjmBDg/bYtuojJGQOaC5ozjnbZTNYbgsaW33A1CaxveBdmbJvcCymZGdXeyR7zdb+Y/nkgCPO+N2uXXq0EFTsmOTvRgs2OU7fBJsjtA+7L7OB0dZROdMx4LpHEX56H5pgOfEHahzT4OCNN2kL8zA4dW/hS2mkAkjc6S2pA1Nvv8AsnMaHtzNdnZ12I8E0xYLbWsrYw5pDJhs4bnzH88EyGunpJMkxuBvbbzRjjlgHaBtyPeA08bqOoa2QZi0OaBc5Tq3x8v4Vanki9jpME4mOHy5Jcz6UnUc4z1H4XcQzR1ETZYnh7HC4c06ELxpj3RC7CXs2vzHmF1PCPEPqNR6pO8+rynQn3HLQ6Tqbg1Rqvbszh6lp6knVprfud8QmkKTcJrhzWsTM4RubzCbZSqMjVSQDEjqnEIWCHuMaQmEKQiyalgZOAnAIgI2RkgABH4JWRskAkLIpIAz8axSPCKCSpkIuNGNPvO5BeZTyzVEj6uodmfIb3dz8QOi3uOMTEuIincT2dOBpyzHX8LlXVPbuLnkNYNze5ssXrN461Z01xH+TV6TaqlS8x8y/gl0czPIC4H2WHS/j5KvP3Wl4ddx+VlZiOdpe6OxIuDb2Ry/n5URgL+8++QHe2/h5LitnWK9PSPqJM78whHMc1bfVDL2ULLX0A2t5qIzyTO9XhYSOnirdJhzaXvVIzvcLiMHfz8PuoMaG0lMA0kuc9x2DG3Tnw6guMcPL+oS4/IKzJWxsGQyMH+yPQeV/wDlUn4hEDaOOMnfMQXfTZRbJJEM9FAT3nukv+mzVm1FHGwnLHI0ciXArSkq6hzi6OOM35ZLJD12XT1Hf9LSLoyu7DpbMynORpBdt3hz5JkjS035HUa30WhNQVBOY0z2f/WyriCQG2U2Syh9LKrXuzakjzU7MuhzEX5O0TZqd0Wjmn4KrZ7DcXBQGDTa6do0JcBrl3UzXslaJGPMbxoS3r4jos6GqIIDxcXvfYq212ch4fc/q/KCI6d7gC13dJ5+6VHHI8kAEjlYm4spwXDuFt2chzCiczsXhzLPYdcvRMCxDLlOW3ZSDmNAfhyWgJQO+8d/3iG7/wDsP3381WpRHWMLGjVtzb3meXUfzRWYaUOsye8d7ZZgeXQ+CaAdDicTQ4F2U8y3UW/Hw06KR81M9xBBbfUOj3F+fT5bqpiOESQtEgOU+65ovp4eHldZD5ZqVwa7RvI8v+PBSz7CZryRiwdcNdraRtsrh49P5cc0ojndZrcsnNp0uqMNSXjQi17lp2/nirURu4OZYjkL6gfz+BTTI4PQeEMc9epzRVDv+4gFhf3m/kLoyF5TFWTUlVFWxd2aMg26+BXqFFVx19HDVRexK0OHh4LZ6PeuvT8uXxR/gymqWnk1OuPDHkWQITyE0hdtHLGOGianph3TQAcmJ5QIuhjLIRSSUSIkkQ0lODOqQhltbIuGUap+UXuoa1/ZUssn6WOP0UZPCyOO7weMY/WvqsTqXXvmlcfPWwVaKIzyshAOWP2rc1G6S8xmfcnMSPPqp6ZwgjL7gOH3XzepLqk5e5vacVGKXsabGBoEG/vPtyJ8folJH2gyhxZGNCbauNuX80UFDmLTI4+0d3Hn/wAfurJJe4DUNAsNNvH5/VVMtJYWQUUF4w0P3Lt/vz/nnlVlfJJKY4b25u5lOrKwukdHHe/08/wp8Mw0yuAtcndVylgnCOSvS4ZNVOsRe66rCuDhLlL2810HDfCheBI9l+gXe4Vw+2HV7QXXsCQvNKqeuFE5XB+BISG3huOrgurpuDaSJljG3yIC6SlpWxABoCs9hci9rqpzbLlBI5OfgqgqN4W6dG2WdUejnDiCTA038LL0AQeA+SUkAIRlh0o8Zxr0cU4a7sYiNbjwXLzcGNpy7NHr1Xv9TQB+7brBxTA2Ssd3BqmpyE4RPn3GuGzCwywNN2i5b+6w6V5a/KSQ7l4+C9jxjBjC8jLoF5txJgbqOcTwtsx5JHgeivpzzszzVaWN0VWxiaIlnLWxOw6+X2TLtZIYptAdQ7kfFTUz7sY+5brcEe6en85FWpadlTa7LXOob7p8P2+XNXnnM9sRa/ulzXNOhBsQfytOGrLoy2oPP/OY24v4t/nkqRZ2LhHK/KWt7r7aOHj+eSv0kfakNuNR5EoTFgjkxCWFhBIdG43DmnMxx5nw+6pzdnUh7g0XO+tw7+6vTYeSD2fcfa7mkWPxHMeP2WRIySGR+XMx7d2pgMjp3xuuw5mb36K80O3HcPLMNLptO67u0a0tO5byB6+S02MZKQ1zACdSRy/spJiIKWaN/cd3TtYi4XfcFOcMLkhcSezlOXW9gdfyuBnivL2rCBYkG2xH52Xa8By5qepYbkgtcfkuzok+m6S90zlaxHNu37NHUppCcUlt0ZIjsmEEKU7ppUkMjIQCcQmlJoZZRa3rskCOaRd0USA+4AQvcoAF3PROa2yACqmLG2GVR6RO+yuBUcbYXYRWBu/Yut8lVVfof0JU/jR4exueYaaMBcpiM1mDcuF02Nrg14HMgX8AnUetQ6R18rNT8dAvm7N+jQD+ya1luWtupUVbWGGNsLSb2uSoXSkvLuetrdLaKq8kvBvuBfqq+CRfoqdr5jz13Xf8I4B61I15b3QuLwWHtZmNJ52817jwlhjaeijdlsSNF5a0j228Mm5huHMpo2sa0fJa8NPl+6bTxiwsrjG8l5kj1sdFFrZT9mBbRKIC4Kk5qaRBsjt5fBAgWUhAKaW/BMCExBwKrz0gc3qrhFrJW0SFg4vHsFErHENF153jmDieGWB4tfVp6H+fuva6ymErDouC4jwzs3l4Gh8E0DWVg8MdTup5HtIIGYtcD7rh/f8AfqpadziCHDVupB6dfh9lq8RU4gxB9m5hMM4FtMw3+f7rKaCMj2m/NpJvvyXsi8rJ4Jxw8F0RR4lERoXsFyCbX8VmNM2Gy9lI4luoaeS0QwRPbPD3HDXrY8xbr/OSlmdT1UWfKAdy08vFWFeCCPEnOYwPJEjdQTrm+P1/dRzvgqXNEgtLyc3TMPPr+/mqVZTupMpDw6NxOU9PA/zxVUVNy61y1p1B1I8f5+E2I0oYBFLdhuxxsRbQjmPlr9OSne3se80uDo3HY305/sqNHWZHgSE5Xc9wVbrP6Ekcndcx7dbag9fokgHzhr87gAA4XIbs3qF03o+c4uqsxGjWi3xK5eMmRhbvu2111XAEeU1btdQ3911dI/y4f+7HP1X/ABZfY7A7pJHdJbsxoCEwp9k0hSQDSmEJ52TExlhOa26DW3KkAsoERAWRCVklFiEoMQbmoagdY3fZWEHND2Fp2IsoSWU0OLw0zwytZ6vEGBt3v5eaieDBGIibvOrj48gtiupDHWVb5W9+J7msHQ33+Swp2O7fvXFjrfe6+cSj0txfY30ZZimhOmDpcuwBA16JMDb33HLqVWDCZHDneyutgLiA2xJ38FVItidNwfS+s18Zc05QRp1XveERhlOzTReVejnAnveJpAQxpufEr16laGhoGwXgrPc6lvHCNKnHdCtNVan25K00qCLGTsT7KNuqlDVMgwWN0rXT8hSyeaYiNzdLKMhT5fBRlngojIrB17lY+OYT61A6zbmy2+zFrpFt22cNCmM+fOOcLdAx0gabxnONOXP6fZcbcNjvplBAIHIHn/PFfQHHHC7a+jklhYHEC7m23C8Eq4H4bUSRyAlsbjG8EbsOx/nVX0pdjy14dwwPcXFjnaG1j49f2PzUdbenlNRCe4495vQ9D9fqFDUTiAAON27hwG3j4hE1V7u0LX6OBNwfP+dF6MnlIHtz5og60MvsX908vx8VBW4e6OKOoh7oyNJFtTpY/YpxPZkht3MPLmD/AMK3TPLm5M7g25DrG+lrg/PVAjGppnNfkLSQTbL4rTqJDNSxgHMGu06i/wDdZ9UI3u7RlmX3A5H+furWGPIka0m3XMLi3NMRbpZP6kbgL7ZtPBdzwRHkbW76PaPouPEETagGJ+mxabC35Xc8HNzUVTLyfLv5ALsaIs3cX8mcvV5YtmvmjeS5InwQW4MiJNKcgU0Aw6pmVPQ0UhostFh5pyF0QqmQEkkiFEBI2CSVvFMDzvjKgfSYx2rGns6gZwf92xXKVEQAeN3A5rnmvWuJMPFfhU7Q0GRjc7D0IXlktjG6419m+9lidYtvJruS4lua/SbjzaPS+Y7GS1vZHMRfUnwWjgzTU1bImAZn6DwWdWXjuXHUaldF6L6b1/iJufUN7x06Lize2TsUlmSR7Vw7hjcKwyGnA7wF3eZXQ09zYDl9FmtcyKMvebNaFzVdxPXzSmOnhfFEDuAbuC8Cj1PJ1OrpWD0aGojYbF7fJXorSWsvHTxfUYfI10zZTz03PxWvQ+lIewICA3c9VYqZW6h6q1qlDRcWXnlP6V8OjLW1LHxE8zst2m43wyqZninDha908EctnUA66paLNpcUiqm3Y4HkrTZbt3Kjklgntpog5tk1sl0HyWCASC0BJzQVn1Ff2Trc76WWXXcSto4yS/M4cihDaZ0MkTS0hwBBXgPpc4cbhWKumjBbDUNLhbpzHwOvxXX4h6WXU7nNjYCR7pC4bivjTFOLmimkw8BjHZmPDSXAq2Kw8lUnlYZ58yUhroHuFxyO1ioWy9m/I6/QqTEKKeindHLG5r2HQEbhUw4PO9hfTwXoTXJ45JrkuPzNF76bjXkpWuJYHNJOgzAch+FVgkcT2btjsrdMySFri0ZgBcW1sEZEUJdHkAX30vvzurtELMDxc3tpdV5Wt7fKLku2urVMe6wC2W5GvSxUiOCWmeBdxubkt15r0vhGHssChNrGQuf9f7LzKIOfJa+p8F7Dh0Hq1BTw/ojaPotF4ep5qyn7I4WuTxTjD3Y9JF/tILXGZEmuTkCmhjE1PKbZSGWcounJBJUtkAhLmlZJABsUrIjVGyQEcrA5jgeYsvJK6m9Wr6iAg2Y5w181685ef8Z4f6viQqWMyskF3O6u/wCFwNfo9VGNRdn/ACdrQ6vTVcH3OAxYnMehXb+hWAS4jVTZdY48t/Elcjj1MWDM29iNCvSPQhh9sJrKwjWSbJ8h/dY6r8JsbdZmemxQdsLWBHzVxmGwEAGNpUlLBlYDysnVFZFRtzyHZeJPB0MZGf8Ax2gnaRJTREHe7QbqvPwPhLhnZTtY7fugt+y5bHfTBFhlYKDDcKmrqtxsGg2v00FyucrvTlxLR4hJRVODYdQyRus8Tuecml9bK2MXLdFM5Rjydhi3o9o5x3GEHffZZtHwS6gecjyb7glc5SenvGah0LDg1BUSSydn2UTntcL7WvcarucB46ocdqTQVFPPhuJM9ukqW2d45Ts5RqRlFbjpuMuDZwhppQ1rnDTS4XQwzBwGu6w3NDXggWWlQnMPJU9Ze44Rpteo5pTZSCI5QVBUjs2nVS7EDKrpLhw1uViTYY2quXX10+C1Z3guIvzUEtRFTQunme1jGAkuJsAFDqZPpRit4IoJX5nxhxPgtqk4Tw+FotC3RcTjXpfpsMjElHQVFVBn7PtwMsZd0ueaw4vTtVmSqMlNRRxxNDo2Znl8xJHdBAsDY316L0wjJnmqTgnydpxr6PKHG6IiNvZSsHdc3Wy8Gxvh2twOtkhqYiC02Lhs7oV6hS+nGGoiEtZhVZTRE5RKO+wkbi4sr2JQYbx3h5mo5YzMBdpGu/I+CfU4PcOiNRZR4rG27MzjlyuGpXYcEYL/AIu3EXkDK2ActnE/2XP4rg9Vh1XJTSxPifq3KQvUPRtgcuG8MiolZlfWO7UdcgFhf6lWyn6clEKb68M8elL3V0gsbh9iPEFaMUFntA0ygnzurdZhjY+JKxmzWzPJHxuFNDTiWYsaCb2aL9Vat8FEljOS7wxg3+IYg0uYTCzvPPLwC9JAsLLOwPDm4bRNhA7x1f5rRW80mzVvRWeXuzFaldOvVfsuBjxqmp7ybbaJlidl1TniTXJyBTGNIQTiU2yYFoI8kEeSqIgTmhK3iiEgCkigVEQ+GIzyZAbCxcT0A3XHcaUjpqaOqp53ywuJsDs2y7Sle9rans9X+rvsPkr9Jw9T4hgTWWAD4tDbmf7rHa/d1FcKin6cZ+ptdAsaUrR12vU3j6HglVCJ6fI43ynUr1f0QUPq3CTAQQZaiR/wvYfZcDiuHf4dXT00gAyuLTpoCCvX+CaUU+BUUYbb+mDbz1Wdry2O7bQw8s6qGIZALKrWYWKsZLD5LRhZoFcipxuvLjJ6s4OOpeBaOlqvW44IxKTfNbvDxv1WLxx6LIOLJmVscjqStDQx8jWBwkaNsw01HUL1DIGiw0UUkR52VsZOPBXJKXJ5HwP6K2cK4iMRqw3EKqK/q4ewsZG79VtST0W/jXA7uJcRjxGrmjgqoyHRyRAtLCPuu2NOTzKdFRhmtkOcpLdjjGMXlIq02HkU0QncHytADntFg4jnbxU0cbY5e6AArD9BYKH3lS1jgsWS4ZO4Cs3EJLtt1VwnuqhXNu1E+BwSyQUlNHMSJGgnkszibhJ+OsFM6RrKOwLgHWL3X5+A+/ktGElpDgVosPbtAduiG+wSynk4up4OpJuFpuHZqVj6d13RujGV8b73DhuCbrzuj9A9Z6+HV2INdTjvFsERD3Dpc6A/Ne7mmN+aliiIIKujUmtimdOEt2jgavgwvwWPB6Sip6WgjblDSM7iOZJO5VTAOB24BMTATl6EcvD8L050QcFXfSNvewTlJy5CGI8HLT8OYfihjNbSRzGN4e0ubqCFLXQNjaGsADdrAaBbskAaNAsytjueSpeeCa5PCOKIDTcVVhFrGQEjwIH9lrcC8PyYtjvYtb2kIu9x30/Y6qpxn3eLqq4JbZvLwXqPokwx1IZSI43xSMBzgWe0nUeYIXrcmobHk6U57l7iHBsPw+h7GnaG1NM1r3WHuk21XMrsOMmdliM4aPapCHW6C1lx62Phe4nVtpKbz0vBk/E1tCjcRcF8UUxsnspocQLKRA7aLTGcIykjYnkUCmSQLIFqckmBMEeSASVZEOqeNkGoqLEOQKKF1ECahkENbE53suOR3k4W/ddNhFPJDhMcIcA4FzLE9CVyLvZNt1rVOISBlG8PIZLGbgfqWP8AFNLpcK6+hs/CtZyU7f7/ANnLce4DC3FIXunhdNMLljDttv8Azku44biDaaKMbMAaPguSrMIEpdXWu9rsxcV2PDvdisfMfFZVS6o7mqlDolsdHBHoFcYDZVoTdWmvAGpTiQkOy87JjgLp+YkWA+aGUlMgvmR5egSO1k/Ibfsg7TmgeSvNZoVYOBcSn1El3Wbz5qOJl7qtlsduSYaqnWNNrrQbGQNVDURXbY21CHHKGnhmVE8ZlqU5uAsqVvZyGy0sOka5u+2llFLccnsXMoPJODbJ4aDsE8MVyKWyPKgW6KQtUbkyKKsw0WTVtJuteUjUrKrCAxxUGWI8W4ypBPxHM/Lo4NAd42XsPoro3U2BszVGcH2GOHejB1I+a4GvwgYhiT3PAyukAubixJ3v4Fem8PQHDcNa1wLcgs8HqN06lTEUkRhRy2ynx7aKV8gIvMxsLT4Xu77D5rilv8Y1rqivhgO0MVyPF2v2ssBfQfD9v5NnFvmW/wC5gdfuPNu5LtHb9v8AoCEkUl3EzigUbtCpEC0FSGiNG1+aTgAUExkwRQCPJQIjmooNRURBCSCKiAlYbA+twmRkIzT0snaMaN3NO4+6rqzh1QaWraQSA8ZD+31+65es2v6i0lFcrdfY62iXf6a7jN8PZ/cfRPZUUhjlaW5tMrhYrU4aMscRimvmYS0E9OSlx2gOM4PkpHBlVGLgHTVDB3SkMdUNLJnMa6Rp5OtY/VfOIex9Hm87nTQv2VlhVGN1lbjcLKRAstFhdP0tdRtdonE3CkVtDnAbrPrKnKSwK4X923gs2ugkLS9guRrZKRKC9x8cBe25PmnMLGPDbrFxriqmwDBqnEJWPk7Bhd2bB3nHkB8VwvC/pE4r4gxMSz8KSR4a4/50TjmjHU5va+FlGK7otaZ7D/TI7p3UFX2bWW2WZDjcZYNb+eipY1jNTHQTS0NG+tqGNuyBrg3OfM7KWSKg8l/1cSuuLFRtZ6tMCNMy4Hh70m4tFjkeEcT4A7Cn1H+RKx5cw+Bv9wu5lrGVU0bYjfmT0UWkTw+5s004doVZvp1WW0ZMrh8VejfmYCmiuSJCbEqGV9inFygkdfTZNiSIZn3CyMRfliIvutKd2lljYo+0RtqSbBIkP4dwuOaLtpQ1zHZw6/MLZMbpjHSRFxiFjLORplHLzKjiwV9ThMFIKgwMzAyFu5bvZLibEY8LwU01PZmYdlGBu7qfIBOhRlcVY0o9yNevG3pSqyfBwuK1Xr2JVVSNWySHL/6jQfQKon2sLBAhfWKUFTgoLtsfKqk3Obm+WNSskiFYiAEx5topUwgHcJoCIC5T8gTrBJPIZCEUAnAaqLALdkSkdkEhBRCAGiKiwCg4XFkgUUgOkwSo/wAQpyM9qmIWd/vHIq4yB8VQ0uFjY/dcnTzS00zZoHlkjdiPst6ix99dWQRTxtY43GZp0cbLD6rotSlVdagswe/0/wCG10rWoVIKlWeJLb6m/FodrqywqvEOuylFws+zSJ5RaY8qTNoq7HXT8wCQEmlk1+t+aaJQRdMMo16Jhgr1FDT1A/qQxuHi1JkMcLMrGho6BTPeLHX6qB74xvIkngluyrPhdPNJmILTe5yndI08dJGRHoet1N2Tzqx7T8U17GlmVzw53glknuZVRQU9c9j6iJkhYbguF7FXaWBkFmsaGjkAomxPDyGnS/NWGhzTqmJsuRnZWWHTTRUopB8lOHW02QRJnG26hc7mk5+h1UTnaIEQym5WdPGJamKM2sXga+avSOsHa7rKxardh9MahjQ6QEZAepKshBzajHlinNQTnLhHT4hWUuGUbp6ibKxugYDq88gF55imJz4tVmonsOTGDaNvQKGepqK2QS1MrpH257N8hyUdlutI0eNnHrnvN/gwWr6w7yXRDaC/IECiU07Luo4gEgiNQgN1IBFNKcSgUwAkkkmAQnDdNCIUWA9BFApCC1EoBHmosBBFCyKQBbunNldBIyZp1jcHD4IDdFwuLJSipJphGTjJNHe08okYHN1BAIU4OuqwOHqztKFsZPeiOQ+XL6LabKDbqvmF1QdGrKm+zPqNpXValGou6Jg7Kd06R5y3CgzjdStN22XmPSQT1Ip2FzjyXIVvpOwSmqH0wxCnMrXZCwPF79F2T6QSkk6jouTxHgTBRigxaDDoGVl8xlDfe69E18ycMdzNqON55tYKKukadskLjf6J9LxTM5wE9NUw3Ga00Zb9dl0tJM2MNbPED4rVZBTyMDhlsR8FJRyX9UVyjk2cSU3aGMzxtcfdLxqLJsnFFBTx3knaCRp3gt+p4ewuebtJKWFzxoHOjBRbw9hkBuyngabb5AEdDJddM5F3GdM7ecAcrbqRvGtPHq6dlv8Ac4Bb1bBRUuYZI39CNFh1eFw4wzsZoWOa7SxF7BJrHINRayjRwLimhxuR7aWoilMZyu7NwdlPjZdIzvC41WDw1whhnDsDo8OpI4O0OZ5A1cfFdC1uVuW10meWWOw123RMJFuic420UMjsvyQiJDIbu0O657iabNLBT30F3kLoLixdfbVcfiNR63Xyy37oORvkF2dDt3VuovtHc5GuXCpWkl3lsQpXSugvoCPngU06opFMAIWSci3ZMYECnEJpTAakigmgCE4BAJ4FlFsBBIpJIEII80ESosApJJwF+aQgjZFDZFAizhdZ6lV3cbRyd13geRXUxTNPNcW8AjVXKPGHxOjjl1A7t/ssp4hs1tcR+jNf4bvG828u26OvbICfFWYjcLIpakSC4d8VowyDmVksGtLzdlDNGHX0T2uuN04BIDKngMYJY26pyYuKPR8MzRzc0XC6MMDtxuo5KWN17sBCMtFin7nMnivD2+1LIOWsZT28Q01U20L3uvucuq23YZTO1MLDbwSZQUzdoWA+SfVIl1x9jBMLqs5sriPHkr9JQtiAOUArTELGiwASIslv3IubY1jcoQcbIlMeQEFZG52tyq8klzppdOmkDeaoS1TGNc57gAASSpJA2QYxXeq0ha0/1JO60Lm2ts2ykqap9bMZnXsdGjoEzot/o1krall/E+f6Pn2tX7ua2I/CuP7AkiUF2UcYRSSSUsgAhIEDRFC2qACUw7p900hADUijulYpjCAnJJKLEJJKySMgJFBJIAjZOTQpALJCYhsikkgRHM8MjJOyjpnw1kZMbw4g8uSVdHmo5pHXbDEwue7oFxXowxR9ZiNY0uLonPOUE7LM+Ia8ejy1yajw5Qkqnmvg9FpKySkIY++XkVu0deH5S1wN1nPpmyMtZUjDPSPzRONuixeTanbQ1AI3F1ba64XGUnEBicG1DbDqFvU2IwzNBikBHS+yANYSIiS6o9s7kdCnCUuG6YFsv5KMuuoe08UO1QBOXjqNU0m+6hMgPvWUb6gAe0gCZ7wFTqKkNG+yhqa4NGUEX8FmVFSXDc/BMQ+oqy4mxWXib3OiLL6c1Y7TnzWdjlWKPDp6gj2GlynTklOL+ZXVWYNL2IAE4IxMfJQ0lZa8VVEJGOGx6hJfUKDg4KUN0z5dWUozcZrDQk1OQsrkVCSKSR2QA1FIJJ5ADggCnJrhqhDEd0CUkVIByNkEbqDEJKyKSQAskEUkAJPbrumhqe0WQJisnwwvqJWRRgl7zYBMK6/hbBexiFbM3+pIO4D7o/uvLd3KoU3J8nqs7Z16ij27nH+mGVnC3o6lij9uYWc79RK8v9BbhURTSA3e12oXrv8A1E4BLi3o0rJoP8yjLZiP1NB1XhX/AE+YiWY3WUJ2fGJB8CsJeTc5OTN7ZU1BKKPoWMd0XQfGHC1gU5moTrLkHWM2ema64I0VF0E9O7NC8iy2pY2kEndRFjeYFk8hgpQ41WwizxmCsDiaRh1YU408ThsVDJhsbzoSE+oWCyzin9THfBPbxC2W/eyhZxwxvJyJw0jmE+oGkaDsbAGhJKiOKSy+SgjohcBylFIWu02RkXIO2fIdSSfBOax7txopo4izdPIJFlFsaRX7IjdY/FsWfAqpo5sK38lysfiru4NVXHuFOL3CS2Om9H2DQ456NsPo5LZ2Rf05ObHC65qso5qCqkpqhhZJGbELrPQyXN4Jorm/tW+a2+M+GhjFJ65TMHrcI2H+o3p+Fr9Jv/Kapz+F/hmO1ax81OpBbr8nmSBRIIJBBBGhB5JLVmVGooJKXICRKACckwGprt05ByaAboldJJSGSJJJBViCkkkgQkhqki1ADwEdkm3c4NaCSdgNytnD+EMVxAB5h9WjPvzaaeW6qqVoU1mbwTp0Z1HiCyR8O4ScUrA54/oRG7/E8gvQYog0AdOSqYThceF0jaePvW1c79R6rSa3ULLX1159TK4XBrbG0/T08Pl8lPHMIjx3Aa7C5R3amF0d/ML5E9G+B1XB/pPqsKq2ZZIs0WvMbgr7NiFnaryv0icBAcb0HFNKwC7THPYb9CuRcx9OTr20sSSLkZ0UuUWUUfshTbBcc6wxwB0IUXZNupjtsmFNDAIWpxphyKAdZTMcCLXQBD6t4oOgPNWgQUHABIRWDA3bVIlSmyZugADVGwSAARsgBhWXj8HrGHTR/qYQtZ2g2UJpX10jKdrdXmycedhN7G36J6WSh4KoI5RZ9ifqu3jdpZZmH0zKGjip2CzWNDQrsTrLupelHDk8yOS4x4RfUzHEMOY3O7/MiGmY9R4rh54JqWQxzxPiePdeLFezzMD4XtdzFwqL6WKpj7OohjlZ0e0Fdez1adKKhNZS/c493pMKsnOm8N/seRIL02fgjB6q5ED4HHnG82+RWRXejd4BdRVoP+2VtvqF1qer0JcvH1OTV0qvDhZ+hxN0VexLAMSwlxFVSvawe+NW/MKiF0YzjNZi8nglGUXiSwIoFEoKaIjLJaouFtUNVIY9EIXWhQYFieKW9Uo5XtP+oRlZ8zoqZzjBZk8IcYSk8RWSihzA6rtcO9HLjZ2I1gHWOAX/AP0fwuow7h7C8Ks6lpGNf/5H953zK5lbV6MNoepnSo6TWnvLZHm+H8L4viRBho3sYf8AUl7jfqunw70dxR2diNU6Q/8Ajh7o+Z1XZpFcivq9eptH0r5HVo6RRhvLdlGgwbD8NH/aUsURPvWu4/E6q1KDkKkAQeLtK5zqSk8yeTpwhGCxFYRTynopI2kJ4F9E5rdUDwJo1UWKUDcSoZKc7kd09CrQbZOGnJRlhrDJJtPKPMpKeSlmfDK0te02KcOS7nGsFjxGMyMFpm7HquLlhdBIY3izmmy49ak6bwdejWVRZ7kRGhKjIU9tFG4a2VSLiI6JXI16JxCGVMYBJc8wU8SdSo3MvqkxpvtdREPvdK6LW3BOyNrIAACdbRIAnkjlsgBjttNF0XDeE5G+uTNs4+wD0UGB4P63IJ5h/SadB+pdRoBYCwGll0LSh/vI8F1W/wBIkZKezUoEAlFuhXQOeTalp8kGRaC/RC+hUoGgUeBgDcqdZKyKQDXNzAhwBB3BCwcW4MwvFAXxx+qTfriGh827LoCmqylXnSfVB4KqtCnVWJrJ5TjPCWKYQXPfF28A/wBWLUDzG4WJde4rFxbg/CcWzPMPq0517WHS58RsV3bbW+1ZfdHEuNGfNF/ZnlDk1dNinAWKUOZ9OBWxDnHo4ebfwuakY6J5ZI0scN2uFiF3KNxTqrNN5OPVoVKTxNYPV8P4RwjDrFtKJpB/qTd8/LYfJbIFgAAABoANgijZYapVnUeZvJtKdGFNYgsARslZJV5LBJJIpAKyThcIpIAiAsnNQsnBWAPS2RZqi5qWUAGkXWXjWAx4k0yw2ZOPk7zWmRYpOJABUJ01NYZOE3B5iedz08lNK6OVjmOboQVE5l9l6BX4bT4nFlmaA8DuvG4XIYlhFRhr++3NGdnjZcqrbyp79jp0riNTbhmXkudEgwqTLre6JNlQegjypWsn3CJIQMYQShaxTiUWNc9wY1pc46AAalAAC0cLwmTEJA9wLYQdSea0cL4ZsBNX6ncRA6DzK3wxsbA1jQ1o2AC91C0b9Uzw17pL0wGMiZCxscbQ1rdAAnJJLpJYOdkSYdCnoEXQIWbulWAbqs/RlhzIH1U7dkpcAPSQuioDEgUUEABJJJAC22UMtJTTuzy00Ejtsz4wT8ypkCmm1wKUVLZhskjsgSkMSSSSAEkSkSggB10U0JXQAmi9x0Ry2TQbPvyOhT7KwBzE65TLEJwPiosQHbpWv4hOsjZAEexui+Jk8ZZI0OadwUnC4TmHRJ7jTOYxfhlzC6ajBcN8i5uRrmOLXAtc02IPJemrOxPBKXEW3ewMk5SN0I/K8VW1T3ge2jd42mef3KN1oYjglXhxJLO0i5PZ+6fhOCT4nIDlLIgdXFeLy5dXTjc9zqx6erOxWoMNqcRkyQsNhu47BdfhmB0+GgOt2kvN7v2V6koIqOBsMTQ1rfqpyLaLo0bdQ3fJza1zKey2RC+wChJJKmfoFCV7Dy5EkjZKyAAjZFoTggCGT2428y6/yCnbsoHd6cn9LQPif4FO32UmAUboXSBUBhugkkgBJJJIASSCSeBZFdJJJAxJJJIARQG6SSAHJHZJJCAZuNVPH3mgnokkpiHFAJJKKAckkkgBhOpCdGEkk+wDyLKCumdTUcszAC5jC4A7aBJJR7gcZgWLVWJ4LDjNW8S1M8zmBpH9OEA27jdr+JuUMaxKqwenfXUkhbK3vWPsnzCSSuSQNnZYXVPraCGeQNDnsBIaNFO/ZJJU9wIHbph3SSU1wARsikkgBWQCSSARBEb5ydy930Nv2VhuySSTGEoJJKICSSSQAUCkkhCYDoU5JJAj/9k=";
function LanyardWrap() {
  const k = () => { const w = window.innerWidth, h = window.innerHeight; return w >= 768 ? 'd' + Math.round(w / 40) + '-' + Math.round(h / 40) : 'm' + Math.round(w / 40); };
  const [key, setKey] = useState(k);
  useEffect(() => { let t; const f = () => { clearTimeout(t); t = setTimeout(() => setKey(k()), 250); }; window.addEventListener('resize', f); return () => { window.removeEventListener('resize', f); clearTimeout(t); }; }, []);
  return html`<${Lanyard} key=${key}/>`;
}

function Lanyard() {
  const box = useRef(null), badge = useRef(null), r1 = useRef(null), r2 = useRef(null), tp = useRef(null);
  const [photo, setPhoto] = useState(PHOTO);
  useEffect(() => {
    const N = 14, S = window.innerWidth >= 768 ? 1.2 : 1.16, H = 200 * S;
    const top = box.current.getBoundingClientRect().top + window.scrollY;
    const y0 = -top - 24, L = (90 - y0) / (N - 1);
    tp.current.setAttribute('startOffset', top + 34);
    let ax = box.current.clientWidth / 2, drag = null, px = 0, py = 0, raf;
    const P = Array.from({ length: N + 1 }, (_, i) => i < N ? { x: ax, y: y0 + i * L, ox: ax, oy: y0 + i * L } : { x: ax + 60, y: 90 + 225 * S, ox: ax + 46, oy: 90 + 225 * S });
    const A = P[N - 1], B = P[N];
    const pos = e => { const r = box.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const down = e => { const [x, y] = pos(e); drag = { dx: (A.x + B.x) / 2 - x, dy: (A.y + B.y) / 2 - y }; px = x; py = y; e.preventDefault(); };
    const move = e => { const [x, y] = pos(e); px = x; py = y; };
    const up = () => { drag = null; };
    const rs = () => { ax = box.current.clientWidth / 2; };
    badge.current.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('resize', rs);
    const C = (a, b, d, k, ia, ib) => { const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, f = (l - d) / l * k, s = ia + ib; a.x += dx * f * ia / s; a.y += dy * f * ia / s; b.x -= dx * f * ib / s; b.y -= dy * f * ib / s; };
    const tick = () => {
      for (let i = 1; i <= N; i++) {
        const p = P[i], g = i === N ? 1.1 : i === N - 1 ? 0.8 : 0.45;
        const vx = (p.x - p.ox) * 0.992, vy = (p.y - p.oy) * 0.992; p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + g * 0.9;
      }
      if (drag) {
        const dx = px + drag.dx - (A.x + B.x) / 2, dy = py + drag.dy - (A.y + B.y) / 2, m = Math.hypot(dx, dy) || 1, k = 0.3 * Math.min(1, 45 / m);
        A.x += dx * k; A.y += dy * k; B.x += dx * k; B.y += dy * k;
      }
      for (let it = 0; it < 18; it++) {
        P[0].x = ax; P[0].y = y0;
        for (let i = 0; i < N - 1; i++) C(P[i], P[i + 1], L, 1, i === 0 ? 0 : 1, 1);
        C(A, B, H, 1, 1, 1);
        for (let i = 0; i < N - 2; i++) { const a = P[i], b = P[i + 2]; if (Math.hypot(b.x - a.x, b.y - a.y) < 1.94 * L) C(a, b, 2 * L, 0.12, i === 0 ? 0 : 1, 1); }
      }
      let d = `M${P[0].x} ${P[0].y}`;
      for (let i = 1; i < N - 1; i++) d += ` Q${P[i].x} ${P[i].y} ${(P[i].x + P[i + 1].x) / 2} ${(P[i].y + P[i + 1].y) / 2}`;
      d += ` L${A.x} ${A.y}`;
      r1.current.setAttribute('d', d); r2.current.setAttribute('d', d);
      badge.current.style.transform = `translate(${A.x - 110}px,${A.y}px) rotate(${-Math.atan2(B.x - A.x, B.y - A.y)}rad) scale(${S})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('resize', rs); };
  }, []);
  const pick = e => { const f = e.target.files[0]; if (!f) return; const fr = new FileReader(); fr.onload = () => setPhoto(fr.result); fr.readAsDataURL(f); };
  return html`<div ref=${box} class='relative w-full' style=${{ minHeight: '720px' }}>
    <svg class='absolute inset-0 w-full h-full pointer-events-none' style=${{ overflow: 'visible', filter: 'drop-shadow(0 3px 5px rgba(0,0,0,.55))' }}>
      <path id='strap' ref=${r1} fill='none' stroke='#D4D4D8' stroke-width='19'/>
      <path ref=${r2} fill='none' stroke='rgba(0,0,0,.2)' stroke-width='1.2' stroke-dasharray='5 6' style=${{ transform: 'translateX(0)' }}/>
      <text fill='#52525B' font-size='10' font-weight='700' letter-spacing='3' dy='3.5' style=${{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}><textPath href='#strap' ref=${tp}>${'MARK.DEV   ·   KORAWIT S.   ·   '.repeat(8)}</textPath></text>
    </svg>
    <div ref=${badge} class='absolute top-0 left-0 select-none' style=${{ width: 220, transformOrigin: '110px 0', touchAction: 'none', cursor: 'grab', willChange: 'transform' }}>
      <div class='mx-auto w-11 h-5 rounded-b-md' style=${{ background: 'linear-gradient(#e4e4e7,#71717a)', boxShadow: '0 2px 6px rgba(0,0,0,.5)' }}></div>
      <div class='hero-id-card relative overflow-hidden rounded-2xl p-4 -mt-1' style=${{ background: 'linear-gradient(160deg,#1e1b4b,#0b0b12 55%,#064e3b)', border: '1px solid rgba(255,255,255,.18)', boxShadow: '0 24px 60px rgba(0,0,0,.6),0 0 40px rgba(139,92,246,.35)' }}>
        <div class='shine'></div>
        <div class='mx-auto w-12 h-1.5 rounded-full mb-3' style=${{ background: 'rgba(0,0,0,.6)', boxShadow: 'inset 0 1px 2px #000' }}></div>
        <div class='flex justify-between mono text-[10px] text-zinc-400'><span>SUT · DIGITAL TECH</span><span>2026</span></div>
        <div class='mt-3 mx-auto rounded-xl overflow-hidden grid place-items-center' style=${{ width: 150, height: 170, background: 'linear-gradient(135deg,var(--acc),var(--acc2))' }}>
          ${photo ? html`<img src=${photo} alt='Mark' draggable='false' style=${{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}/>` : html`<span class='text-6xl font-bold'>M</span>`}
        </div>
        <div class='mt-3 text-center'><div class='font-bold tracking-wide'>KORAWIT S.</div><div class='font-sans text-[11px] leading-snug text-cyan-300'>Web Developer / Web Application Developer</div></div>
        <div class='mt-3 flex gap-[3px] h-7 justify-center opacity-70'>${[3, 1, 2, 1, 3, 2, 1, 3, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2].map((w, i) => html`<i key=${i} class='bg-white' style=${{ width: w, height: '100%' }}></i>`)}</div>
        <div class='font-mono text-[9px] text-zinc-500 text-center mt-1'>MARK-DEV-2026</div>
      </div>
    </div>
    <div class='absolute bottom-0 inset-x-0 flex items-center justify-between gap-3 mono text-[11px] text-zinc-500'>
    </div>
  </div>`;
}

function LanyardOld() {
  const box = useRef(null), badge = useRef(null), r1 = useRef(null), r2 = useRef(null);
  const [photo, setPhoto] = useState(null);
  useEffect(() => {
    const N = 9, L = 32;
    let ax = box.current.clientWidth / 2, drag = null, raf;
    const P = Array.from({ length: N }, (_, i) => ({ x: ax + i * 3, y: i * L, ox: ax + i * 3 - i * 1.1, oy: i * L }));
    const pos = e => { const r = box.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const down = e => { const [x, y] = pos(e), q = P[N - 1]; drag = { dx: q.x - x, dy: q.y - y }; e.preventDefault(); };
    const move = e => { if (!drag) return; const [x, y] = pos(e), q = P[N - 1]; q.x = q.ox = x + drag.dx; q.y = q.oy = y + drag.dy; };
    const up = () => { drag = null; };
    const rs = () => { ax = box.current.clientWidth / 2; };
    badge.current.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("resize", rs);
    const tick = () => {
      for (let i = 1; i < N; i++) {
        const p = P[i]; if (drag && i === N - 1) continue;
        const vx = (p.x - p.ox) * 0.985, vy = (p.y - p.oy) * 0.985;
        p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + (i === N - 1 ? 1.5 : 0.5);
      }
      for (let k = 0; k < 14; k++) {
        P[0].x = ax; P[0].y = 0;
        for (let i = 0; i < N - 1; i++) {
          const a = P[i], b = P[i + 1], ia = i === 0 ? 0 : 1, ib = drag && i + 1 === N - 1 ? 0 : 1, s = ia + ib; if (!s) continue;
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - L) / d;
          a.x += dx * f * ia / s; a.y += dy * f * ia / s; b.x -= dx * f * ib / s; b.y -= dy * f * ib / s;
        }
      }
      let d = `M${P[0].x} ${P[0].y}`;
      for (let i = 1; i < N - 1; i++) d += ` Q${P[i].x} ${P[i].y} ${(P[i].x + P[i + 1].x) / 2} ${(P[i].y + P[i + 1].y) / 2}`;
      d += ` L${P[N - 1].x} ${P[N - 1].y}`;
      r1.current.setAttribute("d", d); r2.current.setAttribute("d", d);
      const q = P[N - 1], p = P[N - 2], ang = -Math.atan2(q.x - p.x, q.y - p.y);
      badge.current.style.transform = `translate(${q.x - 110}px,${q.y}px) rotate(${ang}rad)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("resize", rs); };
  }, []);
  const pick = e => { const f = e.target.files[0]; if (!f) return; const fr = new FileReader(); fr.onload = () => setPhoto(fr.result); fr.readAsDataURL(f); };
  return html`<div ref=${box} class="relative w-full" style=${{ minHeight: "640px" }}>
    <div class="absolute left-1/2 -translate-x-1/2 top-40 w-72 h-72 rounded-full blur-3xl opacity-30" style=${{ background: "var(--acc)" }}></div>
    <svg class="absolute inset-0 w-full h-full pointer-events-none" style=${{ overflow: "visible" }}>
      <path ref=${r1} fill="none" stroke="#6D28D9" stroke-width="10" stroke-linecap="round"/>
      <path ref=${r2} fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.5" stroke-dasharray="5 7"/>
    </svg>
    <div ref=${badge} class="absolute top-0 left-0 select-none" style=${{ width: 220, transformOrigin: "110px 0", touchAction: "none", cursor: "grab", willChange: "transform" }}>
      <div class="mx-auto w-10 h-5 rounded-b-md" style=${{ background: "linear-gradient(#e4e4e7,#71717a)", boxShadow: "0 2px 6px rgba(0,0,0,.5)" }}></div>
      <div class="relative overflow-hidden rounded-2xl p-4 -mt-1" style=${{ background: "linear-gradient(160deg,#1e1b4b,#0b0b12 55%,#064e3b)", border: "1px solid rgba(255,255,255,.18)", boxShadow: "0 24px 60px rgba(0,0,0,.6),0 0 40px rgba(139,92,246,.35)" }}>
        <div class="shine"></div>
        <div class="mx-auto w-12 h-1.5 rounded-full mb-3" style=${{ background: "rgba(0,0,0,.6)", boxShadow: "inset 0 1px 2px #000" }}></div>
        <div class="flex justify-between mono text-[10px] text-zinc-400"><span>SUT · DIGITAL TECH</span><span>2026</span></div>
        <div class="mt-3 mx-auto rounded-xl overflow-hidden grid place-items-center" style=${{ width: 150, height: 170, background: "linear-gradient(135deg,var(--acc),var(--acc2))" }}>
          ${photo ? html`<img src=${photo} alt="Mark" draggable="false" style=${{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }}/>` : html`<span class="text-6xl font-bold">M</span>`}
        </div>
        <div class="mt-3 text-center"><div class="font-bold tracking-wide">KORAWIT S.</div><div class="mono text-[11px] text-cyan-300">React · Web/Web Application Dev</div></div>
        <div class="mt-3 flex gap-[3px] h-7 justify-center items-end opacity-70">${[3, 1, 2, 1, 3, 2, 1, 3, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2].map((w, i) => html`<i key=${i} class="bg-white" style=${{ width: w, height: "100%" }}></i>`)}</div>
        <div class="mono text-[9px] text-zinc-500 text-center mt-1">MARK-DEV-2026</div>
      </div>
    </div>
    <div class="absolute bottom-0 inset-x-0 flex items-center justify-between gap-3 mono text-[11px] text-zinc-500">
      <span>↔ drag the badge</span>
      <label class="ghost-btn rounded-full px-3 py-1.5 cursor-pointer text-zinc-300">Change photo<input type="file" accept="image/*" class="hidden" onChange=${pick}/></label>
    </div>
  </div>`;
}

const TYPED = ["React apps", "Node.js APIs", "clean UI/UX", "ideas into products"];
function Typed() {
  const [s, setS] = useState({ i: 0, n: 0, del: false });
  useEffect(() => {
    const full = TYPED[s.i]; let t;
    if (!s.del && s.n < full.length) t = setTimeout(() => setS({ ...s, n: s.n + 1 }), 70);
    else if (!s.del) t = setTimeout(() => setS({ ...s, del: true }), 1400);
    else if (s.n > 0) t = setTimeout(() => setS({ ...s, n: s.n - 1 }), 35);
    else setS({ i: (s.i + 1) % TYPED.length, n: 0, del: false });
    return () => clearTimeout(t);
  }, [s]);
  return html`<span data-typed-copy>I build ${TYPED[s.i].slice(0, s.n)}<span class="animate-pulse">▍</span></span>`;
}

