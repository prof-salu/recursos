import { StyleSheet, Text, View, Button, Image } from 'react-native';
import * as Linking from 'expo-linking';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';

export default function App() {
  const [foto, setFoto] = useState(null);
  function enviarEmail(){
    const assunto = 'Ajuda';
    const destinatario = 'helpme@email.com';
    const conteudo = 'Olá fulano, preciso de ajuda com a impressora.';

    Linking.openURL(`mailto:${destinatario}?subject=${assunto}&body=${conteudo}`);
/*    Linking.openURL('mailto:' + destinatario + "?subject=" + assunto + "&body=" + conteudo);*/
  }

  function enviarSMS(){
    const numero = '+5521987654321';
    const mensagem = 'Preciso de ajuda como datashow.';
    Linking.openURL(`sms:${numero}?body=${mensagem}`);
  }

  function enviarWhatsapp(){
    const numero = '+5521987654321';
    const mensagem = 'Preciso de ajuda como datashow.';
    Linking.openURL(`whatsapp://send?text=${mensagem}&phone=${numero}`);
  }

  async function tirarFoto(){
    const permissao = await ImagePicker.requestCameraPermissionsAsync();

    if(permissao.granted === false){
      alert('Permissão necessária');
      return;
    }else{
      const resultado = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1
      });

      if(!resultado.canceled){
        setFoto(resultado.assets[0].uri);
      }
    }
  }

  async function abrirGaleria(){
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if(permissao.granted === false){
      alert('Permissão necessária');
      return;
    }else{
      const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes : 'images',
        allowsEditing : true,
        aspect : [4,3],
        quality : 1,
      });
      if(!resultado.canceled){
        setFoto(resultado.assets[0].uri);
      }
    }
  }

  return (
    <View style={styles.container}>
     <Button title='Enviar E-mail' onPress={enviarEmail} />
     <Button title='Enviar SMS' onPress={enviarSMS}/>
     <Button title='Enviar Whatsapp' onPress={enviarWhatsapp}/>
     <Button title='Tirar Foto' onPress={tirarFoto}/>
     <Button title='Abrir galeria' onPress={abrirGaleria}/>

     <Image source={{uri : foto}} style={{width: 300, height: 300}}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
