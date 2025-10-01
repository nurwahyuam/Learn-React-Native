import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';

const LoginScreen = () => {
  const [eye, setEye] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.loginText}>Login Here</Text>
      <Text style={styles.subText}>Welcome Back!</Text>

      <View style={styles.form}>
        {/* Email */}
        <TextInput
          placeholder="Enter Email"
          style={styles.inputField}
          keyboardType="email-address"
        />

        {/* Password + Eye toggle */}
        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Enter Password"
            style={[styles.inputField]}
            secureTextEntry={eye}
          />
          <TouchableOpacity onPress={() => setEye(!eye)}>
            <Text style={styles.eyeIcon}>{eye ? '👁️‍🗨️' : '👁️'}</Text>
          </TouchableOpacity>
        </View>

        {/* Login button */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    fontSize: 34,
    color: '#176FF2',
    fontWeight: 'bold',
  },
  form: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
    gap: 20,
  },
  inputField: {
    borderWidth: 2,
    backgroundColor: '#f1f4ff',
    width: '80%',
    height: 48,
    borderRadius: 20,
    padding: 16,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    position: 'relative',
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    bottom:-10,
    fontSize: 18,
    color: '#333',
  },
  button: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 20,
    alignItems: 'center',
    width:'80%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LoginScreen;
