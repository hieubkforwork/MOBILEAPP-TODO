import { StatusBar } from 'expo-status-bar';
import { Alert, Button, FlatList, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useState } from 'react';
interface myList {
  id: number,
  name: string

}
 
export default function App() {
  const [type,setType] = useState("")
  const [list, setList] = useState<myList[]>([])
  const buttonHandle = () => {
    if(!type) {
      Alert.alert('Lỗi gòiii', 'Chưa nhập kí tự :3', [
      {
        text: 'Đã hiểu <3',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
    ]);
      return; 
   
    }
  
  setList([...list,{id: list.length > 0 ? list[list.length - 1].id + 1 : 1, name: type}]);
  setType("")
  }

  return (
    <TouchableWithoutFeedback accessible={false} onPress={()=> {
      console.log("click")
      Keyboard.dismiss()
      }}>
      <View style={styles.container}>
      <View style = {styles.header}>
        <Text style = {styles.headerText}>TO DO APP</Text>
      </View>
      
      <View>
        <TextInput style ={styles.textInput} keyboardType='default' multiline value={type} onChangeText={(value)=>{setType(value)}}  placeholder="Nhập nội dung..."></TextInput>
      </View>
      
      <View style ={styles.button}>
        <Button title=" ADD TO LIST"  color="#841584" 
        onPress={buttonHandle}/>
      </View>

      <View>
        <Text style ={styles.normalText}> Nội dung: {type}</Text>
      </View>

      <View>
        <FlatList data={list}
        renderItem={({item})=>{
          return(
           <TouchableOpacity   onLongPress={() => setList(list.filter((i) => i.id !== item.id))}>
           <Text style ={styles.listText} > ID: {item.id} Nội dung: {item.name}</Text>
           </TouchableOpacity>
  )}}
        keyExtractor={(list)=>list.id+""}
        keyboardShouldPersistTaps="handled"
        />
      </View>

    </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flex:1
  },
  header: {
    backgroundColor:'pink',
    padding: 15,
    marginTop:20,

  },
  headerText:{
    fontSize:30,
    textAlign:"center"
    
  },
  textInput:{
    borderBottomWidth:1,
    borderBottomColor: 'green',
    padding: 5,
    marginHorizontal:10,
    marginTop:5

  },
  button:{
    padding: 5,
    marginHorizontal:10,
    marginTop:5
  },
  normalText:{
    marginTop: 10,
    fontSize:15
  },
  listText:{
    marginTop: 10,
    fontSize:20,
    padding:10,
    borderWidth:1,
    borderStyle:'dashed'
  }
});
