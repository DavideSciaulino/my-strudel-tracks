// @title SPACE MADNESS @by Sciau

setcpm(140/4)

const lead = n("<0 4 0 9 7>*16").add("<7 _ _ 6 5 _ _ 6>*2").scale("g:minor")
  .trans(-12)
  .s("sawtooth")
  .delay(.6)
  .gain(slider(0.8))
  .orbit(2)
  ._pianoroll()

const leadFiltered = lead.lpf(sine.range(400, 1800).slow(8))

const bass = n("<0>*2").scale("g:minor").trans(-24)
  .detune(rand)
  .gain(slider(0.9))
  .s("supersaw")
  .orbit(3)
  ._scope()
const noiseRiser = s("white!4").att(.4).gain(0.6).orbit(4)
const crash = s("cr:1/2").fit().gain(0.7).orbit(5)
const clap = s("cp:9!4").gain(0.8).orbit(6)
const hat = s("~ hh").fast(4).gain(0.45).orbit(7)
const kick = s("bd:2!4")
  .orbit(1)
  .duck("2:3:4:5")
  .duckattack(.16)
  .duckdepth(.8)

$: arrange(
  [4, leadFiltered.lpf(500)],
  [4, stack(leadFiltered,bass.lpf(350),noiseRiser,kick.fast(2).lpf(300))],
  [8, stack(lead,bass,noiseRiser,crash,clap,hat,kick)],
  [4, stack(leadFiltered.lpf(800),bass.lpf(250))],
  [4, stack(leadFiltered,bass.lpf(600),noiseRiser,clap.fast(2),kick.fast(2))],
  [8, stack(lead,bass,noiseRiser,crash,clap,hat,kick)],
  [4, leadFiltered.lpf(400)],
  [2, silence]
)._scope()
// @version 1.0, first release