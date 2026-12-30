 export async function copyText (Text) {
    await navigation.clipboard.WriteText(Text)

 }