param(
  [Parameter(Mandatory=$true)][string]$Plan,
  [Parameter(Mandatory=$true)][string]$Output,
  [string]$Voice,
  [ValidateRange(-3,3)][int]$Rate=0
)
$ErrorActionPreference='Stop'
$inputPath=(Resolve-Path -LiteralPath $Plan).Path
$base=Split-Path -Parent $inputPath
if((Test-Path -LiteralPath $Output) -and (Get-ChildItem -LiteralPath $Output -Force)){throw 'Choose an empty output directory'}
New-Item -ItemType Directory -Force $Output | Out-Null
$out=(Resolve-Path -LiteralPath $Output).Path
$spec=Get-Content -LiteralPath $inputPath -Raw -Encoding UTF8 | ConvertFrom-Json
if(!$spec.beats -or $spec.beats.Count -lt 1){throw 'Missing beats'}
Add-Type -AssemblyName System.Speech
$synth=New-Object System.Speech.Synthesis.SpeechSynthesizer
try {
  if($Voice){$synth.SelectVoice($Voice)}
  $synth.Rate=$Rate; $synth.Volume=100
  Write-Output "System speech voice: $($synth.Voice.Name) (synthetic; review before publishing)"
  for($i=0;$i -lt $spec.beats.Count;$i++){
    $beat=$spec.beats[$i]
    if(!$beat.narration){throw "Missing narration on beat $i"}
    $name='voice-{0:00}.wav' -f ($i+1)
    $synth.SetOutputToWaveFile((Join-Path $out $name))
    $synth.Speak($beat.narration); $synth.SetOutputToNull()
    $beat | Add-Member -NotePropertyName audio -NotePropertyValue $name -Force
    if($beat.image -and ![IO.Path]::IsPathRooted($beat.image)){
      $beat.image=(Resolve-Path -LiteralPath (Join-Path $base $beat.image)).Path
    }
  }
  $target=Join-Path $out 'narrated-plan.json'
  [IO.File]::WriteAllText($target,($spec|ConvertTo-Json -Depth 15),[Text.UTF8Encoding]::new($false))
  Write-Output $target
} finally {$synth.Dispose()}
