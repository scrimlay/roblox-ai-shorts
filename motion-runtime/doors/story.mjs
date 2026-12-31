const script=`In my town, every house has eleven doors.
If you count twelve, don't open it.
Every night, we counted out loud.
One house at a time, the lights went out.
Then one night, across the street, somebody whispered...
gTwelve.
By breakfast, that house had no doors at all.
Just a welcome mat, facing a wall.
I'm Pip. I'm nine. I count everything.
The stairs. My freckles. The peas on my plate.
There were seven. I hid two.
I still set three places for dinner.
One for me. One for Gran.
And one for Mum.
Last winter, she opened a yellow door.
I haven't seen her since.
Gran writes a number on every door in chalk.
She even counts the fridge.
Mum never did.
She said it was a cupboard for penguins.
Tonight, Gran fell asleep in her chair.
So I took the chalk.
Nine. Ten. Eleven.
I turned around to switch off the light.
There was another door.
Buttercup yellow. Mum's favourite.
And someone was humming my bedtime song.
Just a little bit wrong.
mPip? It's freezing out here.
I knew that voice.
mOpen up, little pea.
Only Mum called me that.
mHow's that scar on your knee?
mYou fell picking apples. Remember?
I put my hand on the handle.
Then I noticed something under the door.
Fingers. Bending in all the wrong places.
I asked one last question.
How many doors are there, Mum?
mTwelve, sweetheart.
My mum would've said ten.
She always skipped the fridge.
That thing knew everything that ever happened to me.
But it didn't get our joke.
I let go. The handle kept turning.
Every door in the hall started banging.
Gran came running without her glasses.
She threw herself against the door.
gPip! Rub out the number!
gIt needs a number to stay!
I could still hear her begging.
mPlease, little pea. I'm so cold.
I wanted my mum more than anything.
But I wanted to keep my gran, too.
So I wiped away the twelve.
And the door went with it.
Under the dust, I found Mum's handwriting.
mGood girl. Don't open it for me.
Gran held me until the sun came up.
Tonight we counted eleven.
Then Gran pointed at the fridge.
gSorry. Ten. I forgot the penguins.`
export default script.split('\n').map(x=>/^[gm]/.test(x)?{who:x[0],narration:x.slice(1)}:{who:'n',narration:x})
