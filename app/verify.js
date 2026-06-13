import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VerifyPage() {
  const router = useRouter();
  
  // State for the 6-digit code
  const [code, setCode] = useState(['', '', '', '', '', '']);
  
  // Refs to handle auto-focusing the next input
  const inputs = useRef([]);

  // Check if all fields are filled
  const isFull = code.every((digit) => digit !== '');

  const handleInput = (text, index) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // If user typed a digit, move to next field
    if (text && index < 5) {
      inputs.current[index + 1].focus();
    }
    
    // If all filled, dismiss keyboard (optional UI polish)
    if (newCode.every((d) => d !== '')) {
      Keyboard.dismiss();
    }
  };

  const handleBackspace = (key, index) => {
    // If backspace is pressed on an empty field, move to previous
    if (key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleVerify = () => {
    if (isFull) {
      // This is the key part: Navigate to the create-account page
      router.push('/create-account');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* --- HEADER / LOGO --- */}
      <View style={styles.header}>
        <LinearGradient
          colors={['#A78BFA', '#7C3AED']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.logoIcon}
        >
          <Ionicons name="sparkles" size={20} color="white" />
        </LinearGradient>
        <Text style={styles.brandName}>VibeFan</Text>
      </View>

      <View style={styles.content}>
        {/* --- TITLES --- */}
        <Text style={styles.title}>Check your email</Text>
        
        <Text style={styles.subtitle}>
          We sent a 6-digit code to{'\n'}
          <Text style={styles.emailText}>retee883@gmail.com</Text>. Enter it below to continue.
        </Text>

        {/* --- 6 DIGIT INPUTS --- */}
        <View style={styles.otpContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => inputs.current[index] = ref}
              style={[
                styles.otpInput,
                // Change border color if this specific input is filled
                digit ? styles.otpInputFilled : null
              ]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleInput(text, index)}
              onKeyPress={({ nativeEvent }) => handleBackspace(nativeEvent.key, index)}
              selectTextOnFocus={true} 
            />
          ))}
        </View>

        {/* --- VERIFY BUTTON --- */}
        <TouchableOpacity 
          style={[styles.verifyBtn, isFull ? styles.verifyBtnActive : styles.verifyBtnInactive]}
          onPress={handleVerify}
          disabled={!isFull}
        >
          <Text style={styles.verifyBtnText}>Verify</Text>
        </TouchableOpacity>

        {/* --- RESEND LINK --- */}
        <TouchableOpacity style={styles.resendContainer}>
          <Text style={styles.resendText}>Resend code</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2FD',
    alignItems: 'center',
  },
  header: {
    marginTop: 20,
    marginBottom: 60, 
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  brandName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#7C3AED',
  },
  content: {
    width: '100%',
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  emailText: {
    color: '#7C3AED',
    fontWeight: '600',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 30,
  },
  otpInput: {
    width: 45,
    height: 55,
    backgroundColor: 'white',
    borderRadius: 12,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#111827',
    borderWidth: 1,
    borderColor: 'transparent', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  otpInputFilled: {
    borderColor: '#7C3AED', 
    backgroundColor: '#F5F3FF', 
  },
  verifyBtn: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 30,
  },
  verifyBtnInactive: {
    backgroundColor: '#C4B5FD', 
  },
  verifyBtnActive: {
    backgroundColor: '#A855F7', 
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  verifyBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resendContainer: {
    padding: 10,
  },
  resendText: {
    color: '#A855F7',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});