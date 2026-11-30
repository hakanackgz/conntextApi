import React, { useState } from 'react';
import { Text, StyleSheet, View, TextInput, Pressable } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { APPCOLORS } from '../../theme/colors';
import { Eye, EyeSlash } from 'iconsax-react-nativejs';

type Props = RouteType<'finInput'>;

const FinInput: React.FC<Props> = props => {
  const { label, showIcon, secureText= false } = props;
  const [secureTextEntry, setSecuryTextEntry] = useState(secureText);
  return (
    <View style={styles.container}>
      <Text
        style={{
          marginVertical: 10,
          marginLeft: 10,
          color: APPCOLORS.LETTERICONS,
        }}
      >
        {label}
      </Text>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: APPCOLORS.LIGHTGREEN,
          borderRadius: 100,
          paddingHorizontal: 20,
        }}
      >
        <TextInput
          secureTextEntry={secureTextEntry}
          {...props}
          style={{
            backgroundColor: APPCOLORS.LIGHTGREEN,
            paddingVertical: 15,
            borderRadius: 100,
            flex: 1,
          }}
        />
        {showIcon && (
          <Pressable onPress={() => setSecuryTextEntry(!secureTextEntry)}>
            {secureTextEntry ? (
              <EyeSlash size={30} color={APPCOLORS.LETTERICONS} />
            ) : (
              <Eye size={30} color={APPCOLORS.LETTERICONS} />
            )}
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
});

export default FinInput;
