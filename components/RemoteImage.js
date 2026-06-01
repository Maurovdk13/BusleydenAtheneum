import { useState } from "react";
import { Image, View } from "react-native";

const getImageSource = (source) => {
  const uri = typeof source === "string" ? source : source?.uri;

  if (!uri) return null;
  if (uri.startsWith("//")) return { uri: `https:${uri}` };
  return { uri };
};

const RemoteImage = ({ source, style, fallbackStyle }) => {
  const [failed, setFailed] = useState(false);
  const imageSource = getImageSource(source);

  if (!imageSource || failed) {
    return <View style={[style, fallbackStyle]} />;
  }

  return (
    <Image
      source={imageSource}
      style={style}
      resizeMode="cover"
      onError={() => setFailed(true)}
    />
  );
};

export default RemoteImage;
