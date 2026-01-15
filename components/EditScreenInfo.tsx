import { Text, View } from 'react-native';

export const EditScreenInfo = ({ path }: { path: string }) => {
  return (
    <View>
      <Text className="text-4xl text-red-500">Tailwind test</Text>
    </View>
  );
};

const styles = {
  codeHighlightContainer: `rounded-md px-1`,
  getStartedContainer: `items-center mx-12`,
  getStartedText: `text-lg leading-6 text-center`,
  helpContainer: `items-center mx-5 mt-4`,
  helpLink: `py-4`,
  helpLinkText: `text-center`,
  homeScreenFilename: `my-2`,
};
