import { icons, images } from "@/constants";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  ImageBackground,
  Pressable,
  Text,
  View,
} from "react-native";
import InputField from "../../components/InputField";
import { validateEmail } from "../../validations/validation";

const SignUp = () => {
  const router = useRouter();
  const [isFlipped, setIsFlipped] = useState(false);

  // inicio Estados del Login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loginErrors, setLoginErrors] = useState({
    email: null as string | null,
    password: null as string | null,
  });

  // Estados del Sign up
  const [name, setName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");

  const [signUpErrors, setSignUpErrors] = useState({
    name: null as string | null,
    email: null as string | null,
    password: null as string | null,
  });

  const onLoginGooglePress = async () => {
    console.log("Google login called");
    // Aquí iría la lógica para iniciar sesión con Google
  };

  const onLoginPress = async () => {
    console.log("Sign in called with:", { email, password });
    // 1. Limpiar errores anteriores
    setLoginErrors({
      email: null,
      password: null,
    });

    // 2. Validar email
    const emailError = !email.trim()
      ? "El email es obligatorio."
      : validateEmail(email);

    //!QUITAR COMO COMENTARIO CUANDO SE HAGA EL BACKEND
    /*if (emailError) {
      setLoginErrors((prev) => ({
        ...prev,
        email: emailError,
      }));
      return;
    }

    // 3. Validar contraseña
    if (!password.trim()) {
      setLoginErrors((prev) => ({
        ...prev,
        password: "La contraseña es obligatoria.",
      }));
      return;
    }*/

    // 4. Petición al backend
    try {
      router.replace("/(tabs)/vender");
      // await login(email, password);
    } catch (error: unknown) {
      handleLoginError();
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
  };

  const handleEmailBlur = () => {
    const emailError = !email.trim()
      ? "El email es obligatorio."
      : validateEmail(email);

    setLoginErrors((prev) => ({
      ...prev,
      email: emailError,
    }));
  };

  const handleLoginError = () => {
    setLoginErrors((prev) => ({
      ...prev,
      password: "Email o contraseña incorrectos.",
    }));
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
  };

  //fin estados y handles del Login

  //inicio handles del register
  const handleNameChange = (value: string) => {
    setName(value);
  };

  const handleSignUpEmailChange = (value: string) => {
    setSignUpEmail(value);
  };

  const handleSignUpPasswordChange = (value: string) => {
    setSignUpPassword(value);
  };
  //fin handles del Register

  const onSignUpPress = async () => {
    console.log("Sign up called with:", { name, signUpEmail, signUpPassword });
    // 1. Limpiar errores anteriores
    setSignUpErrors({
      name: null,
      email: null,
      password: null,
    });

    // 2. Validar nombre
    const nameError = !name.trim() ? "El nombre es obligatorio." : null;

    // 3. Validar email
    const emailError = !signUpEmail.trim()
      ? "El email es obligatorio."
      : validateEmail(signUpEmail);

    // 4. Validar contraseña
    const passwordError = !signUpPassword.trim()
      ? "La contraseña es obligatoria."
      : signUpPassword.length < 8
        ? "La contraseña debe tener al menos 8 caracteres."
        : null;

    // 5. Guardar errores
    setSignUpErrors({
      name: nameError,
      email: emailError,
      password: passwordError,
    });

    // 6. Detener ejecución si hay errores
    if (nameError || emailError || passwordError) return;

    // 7. Petición al backend
    try {
      // await signUp(name, signUpEmail, signUpPassword);
      router.replace("/(tabs)/vender");
    } catch (error: unknown) {
      setSignUpErrors((prev) => ({
        ...prev,
        email: "No se pudo crear la cuenta. Intentá nuevamente.",
      }));
    }
  };

  //* INICIO ANIMACIONES -------------------------

  // Animación de la tarjeta
  const rotateY = useRef(new Animated.Value(0)).current;

  const rotate = rotateY.interpolate({
    inputRange: [0, 180],
    outputRange: ["0deg", "180deg"],
  });

  const frontOpacity = rotateY.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [1, 1, 0, 0],
  });

  const backOpacity = rotateY.interpolate({
    inputRange: [0, 90, 91, 180],
    outputRange: [0, 0, 1, 1],
  });
  // Animación del toggle
  const translateX = useRef(new Animated.Value(-2)).current;

  // Ejecuta las animaciones cuando cambia isFlipped
  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: isFlipped ? 28 : -2,
        duration: 250,
        useNativeDriver: true,
      }),

      Animated.timing(rotateY, {
        toValue: isFlipped ? 180 : 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isFlipped]);

  //* FIN ANIMACIONES -------------------------

  //* INICIO PETICIONES -------------------------

  //* FIN PETICIONES -------------------------

  //* INICIO ESTILOS -------------------------

  // Sombreado para el toggle y los componentes
  const hardShadow = {
    shadowColor: "#323232",
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
  };

  const hardShadowBottom = {
    ...hardShadow,
    shadowOffset: { width: 0, height: 3 },
  };

  //* FIN ESTILOS -------------------------

  //* INICIO FUNCIONES -------------------------

  const handleToggle = () => {
    setIsFlipped((prev) => !prev);
  };

  return (
    <View className="flex-1 bg-[#B5965F]">
      <ImageBackground
        source={images.signIn_Up}
        resizeMode="stretch"
        style={{
          width: "100%",
          height: "97.5%",
          borderColor: "#B5965FCC",
          borderWidth: 3,
        }}
        className="absolute mt-[5%]"
      />

      <View className="flex-1 items-center justify-center">
        <View className="items-center justify-center gap-8">
          {/* Toggle */}
          <View className="flex-row items-center gap-5">
            <Text className={!isFlipped ? "underline" : ""}>Log in</Text>

            <Pressable
              onPress={handleToggle}
              className={`w-[50px] h-[20px] rounded-md border-2 border-[#323232] justify-center ${
                isFlipped ? "bg-white" : "bg-gray-200"
              }`}
              style={hardShadow}
            >
              <Animated.View
                style={[
                  hardShadowBottom,
                  {
                    marginTop: -7,
                    borderWidth: 2,
                    borderColor: "#323232",
                    width: 20,
                    height: 20,
                    borderRadius: 5,
                    backgroundColor: "white",
                    transform: [{ translateX }],
                  },
                ]}
              />
            </Pressable>

            <Text className={isFlipped ? "underline" : ""}>Sign up</Text>
          </View>

          {/* Card */}
          <View className="w-[300px] h-[430px]">
            {/* Contenedor animado */}
            <Animated.View
              style={{
                width: "100%",
                height: "100%",
                overflow: "visible",
                transform: [{ perspective: 1000 }, { rotateY: rotate }],
              }}
            >
              {/* INICIO Cara frontal */}
              <Animated.View
                pointerEvents={isFlipped ? "none" : "auto"}
                style={[
                  {
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 20,
                    borderRadius: 6,
                    borderWidth: 2,
                    borderColor: "#323232",
                    backgroundColor: "#B5965F60",
                    padding: 20,
                  },
                  hardShadow,
                  {
                    opacity: frontOpacity,
                  },
                ]}
              >
                <Text className="text-[25px] font-black text-[#323232]">
                  Log in
                </Text>

                <View className="items-center gap-5">
                  <InputField
                    placeholder="Email"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={handleEmailChange}
                    onBlur={handleEmailBlur}
                  />

                  {loginErrors.email && (
                    <Text className="text-red-600 text-xs">
                      {loginErrors.email}
                    </Text>
                  )}

                  <InputField
                    placeholder="Password"
                    secureTextEntry
                    value={password}
                    onChangeText={handlePasswordChange}
                  />

                  {loginErrors.password && (
                    <Text className="text-red-600 text-xs">
                      {loginErrors.password}
                    </Text>
                  )}

                  <Pressable
                    onPress={onLoginPress}
                    className="w-[140px] h-[40px] items-center justify-center rounded-md border-2 border-[#323232] bg-white"
                    style={hardShadow}
                  >
                    <Text className="text-[17px] font-semibold text-[#323232]">
                      {`Continue >>`}
                    </Text>
                  </Pressable>

                  {/*OR -----------onLoginGooglePress */}
                  <View className="w-full flex-row items-center justify-center gap-[5px]">
                    <View className="flex-1 h-[3px] rounded-full bg-[#666]" />

                    <Text className="font-semibold text-[#323232]">OR</Text>

                    <View className="flex-1 h-[3px] rounded-full bg-[#666]" />
                  </View>

                  <Pressable
                    onPress={onLoginGooglePress}
                    className="
                     flex-row gap-3 w-[250px] h-[40px] items-center justify-center rounded-md border-2 border-[#323232] bg-white"
                    style={hardShadow}
                  >
                    <Image
                      source={icons.google}
                      style={{ width: 22, height: 22 }}
                    />
                    <Text className="text-[17px] font-semibold text-[#323232]">
                      {`Continue with Google`}
                    </Text>
                  </Pressable>
                </View>
              </Animated.View>
              {/* FIN Cara frontal */}
              {/* INICIO Cara trasera */}
              <Animated.View
                pointerEvents={isFlipped ? "auto" : "none"}
                style={[
                  {
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 20,
                    borderRadius: 6,
                    borderWidth: 2,
                    borderColor: "#323232",
                    backgroundColor: "#74857B60",
                    padding: 20,
                  },
                  hardShadow,

                  {
                    opacity: backOpacity,
                    transform: [{ rotateY: "180deg" }],
                  },
                ]}
              >
                <Text className="text-[25px] font-black text-[#323232]">
                  Sign up
                </Text>

                <View className="items-center gap-5">
                  <InputField
                    placeholder="Name"
                    value={name}
                    onChangeText={handleNameChange}
                  />

                  <InputField
                    placeholder="Email"
                    keyboardType="email-address"
                    value={signUpEmail}
                    onChangeText={handleSignUpEmailChange}
                  />

                  <InputField
                    placeholder="Password"
                    secureTextEntry
                    value={signUpPassword}
                    onChangeText={handleSignUpPasswordChange}
                  />

                  <Pressable
                    onPress={onSignUpPress}
                    className="w-[120px] h-[40px] items-center justify-center rounded-md border-2 border-[#323232] bg-white"
                    style={hardShadow}
                  >
                    <Text className="text-[17px] font-semibold text-[#323232]">
                      Confirm!
                    </Text>
                  </Pressable>

                  {/*OR ----------- */}
                  <View className="w-full flex-row items-center justify-center gap-[5px]">
                    <View className="flex-1 h-[3px] rounded-full bg-[#666]" />

                    <Text className="font-semibold text-[#323232]">OR</Text>

                    <View className="flex-1 h-[3px] rounded-full bg-[#666]" />
                  </View>

                  <Pressable
                    onPress={onLoginGooglePress}
                    className="
                     flex-row gap-3 w-[250px] h-[40px] items-center justify-center rounded-md border-2 border-[#323232] bg-white"
                    style={hardShadow}
                  >
                    <Image
                      source={icons.google}
                      style={{ width: 22, height: 22 }}
                    />
                    <Text className="text-[17px] font-semibold text-[#323232]">
                      {`Continue with Google`}
                    </Text>
                  </Pressable>
                </View>
              </Animated.View>
              {/* FIN Cara trasera */}
            </Animated.View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SignUp;
