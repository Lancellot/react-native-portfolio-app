import  {View, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Profile } from '../../components/Profile/Profile';
import { SocialButton } from "../../components/SocialButton/SocialButton";
import styles from './Style';
import { GradientLayout } from '../../components/GradientLayout/GradientLayout';
export default function MainScreen(){
return (
<GradientLayout>
<View style={styles.profileContainer}>
        <Profile/>
        </View>

<Text style={styles.nameProfile}>Assis Pires Neto</Text>
<Text style={styles.description}>Desenvolvedor Web em constante aprendizagem.</Text>

 <View style={styles.buttonsContainer}>
        <SocialButton
          title="LinkedIn"
          icon="logo-linkedin"
          color="#eff3f54c"
          url="https://www.linkedin.com/in/assis-pires-net"
        />

        <SocialButton
          title="GitHub"
          icon="logo-github"
          color="#eff3f54c"
          url="https://github.com/lancellot"
        />

        <SocialButton
          title="E-mail"
          icon="mail"
          color="#eff3f54c"
          url="mailto:assis.pires.netors@gmail.com"
        />
</View>
 <StatusBar style="light" />
</GradientLayout>

);
}