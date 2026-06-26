// src/screens/PredictionLoginScreen.js
// شاشة تسجيل الدخول لقسم التوقعات (تظهر مرة واحدة فقط)

import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, KeyboardAvoidingView,
  Platform, SafeAreaView,
} from "react-native";
import { colors, fonts, radius, spacing } from "../theme/colors";
import { loginPredictionUser } from "../api/predictionsApi";
import { savePredictionSession } from "../services/predictionAuth";

export default function PredictionLoginScreen({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setError("يرجى إدخال اسم المستخدم وكلمة المرور");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const user = await loginPredictionUser(username.trim(), password);
      await savePredictionSession(user);
      onLoginSuccess(user);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Icon + Title */}
        <View style={styles.header}>
          <Text style={styles.icon}>🏆</Text>
          <Text style={styles.title}>قسم التوقعات</Text>
          <Text style={styles.subtitle}>
            توقع نتائج المباريات واجمع النقاط
          </Text>
        </View>

        {/* Points guide */}
        <View style={styles.guide}>
          <View style={styles.guideRow}>
            <Text style={styles.guidePoints}>25 نقطة</Text>
            <Text style={styles.guideDash}>←</Text>
            <Text style={styles.guideDesc}>نتيجة دقيقة 100%</Text>
          </View>
          <View style={styles.guideRow}>
            <Text style={[styles.guidePoints, { color: colors.mutedForeground }]}>5 نقاط</Text>
            <Text style={styles.guideDash}>←</Text>
            <Text style={styles.guideDesc}>الفائز صح فقط</Text>
          </View>
          <View style={styles.guideRow}>
            <Text style={[styles.guidePoints, { color: colors.border }]}>1 نقطة</Text>
            <Text style={styles.guideDash}>←</Text>
            <Text style={styles.guideDesc}>توقع خاطئ</Text>
          </View>
        </View>

        {/* Login form */}
        <View style={styles.form}>
          <Text style={styles.label}>اسم المستخدم</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            placeholder="أدخل اسم المستخدم"
            placeholderTextColor={colors.mutedForeground}
            autoCapitalize="none"
            autoCorrect={false}
            textAlign="right"
          />

          <Text style={[styles.label, { marginTop: spacing.md }]}>كلمة المرور</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="أدخل كلمة المرور"
            placeholderTextColor={colors.mutedForeground}
            secureTextEntry
            textAlign="right"
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity
            style={[styles.btn, loading && styles.btnDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator color={colors.white} />
              : <Text style={styles.btnText}>دخول</Text>
            }
          </TouchableOpacity>
        </View>

        {/* Test accounts hint */}
        <View style={styles.hint}>
          <Text style={styles.hintTitle}>حسابات تجريبية:</Text>
          <Text style={styles.hintRow}>ali2025 / Ali@1234</Text>
          <Text style={styles.hintRow}>ahmed99 / Ahmed@5678</Text>
          <Text style={styles.hintRow}>sara_fan / Sara@9999</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: "center",
  },
  header: { alignItems: "center", marginBottom: spacing.xl },
  icon:  { fontSize: 56, marginBottom: spacing.md },
  title: {
    color: colors.foreground,
    fontFamily: fonts.black,
    fontSize: 28,
    textAlign: "center",
  },
  subtitle: {
    color: colors.mutedForeground,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: "center",
    marginTop: spacing.xs,
  },
  guide: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  guideRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: spacing.md,
  },
  guidePoints: {
    color: colors.gold,
    fontFamily: fonts.black,
    fontSize: 15,
    minWidth: 64,
    textAlign: "right",
  },
  guideDash: {
    color: colors.mutedForeground,
    fontSize: 14,
  },
  guideDesc: {
    color: colors.foreground,
    fontFamily: fonts.medium,
    fontSize: 14,
  },
  form: { gap: spacing.xs },
  label: {
    color: colors.mutedForeground,
    fontFamily: fonts.medium,
    fontSize: 13,
    textAlign: "right",
    marginBottom: 4,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.foreground,
    fontFamily: fonts.regular,
    fontSize: 15,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  error: {
    color: colors.live,
    fontFamily: fonts.regular,
    fontSize: 13,
    textAlign: "right",
    marginBottom: spacing.sm,
  },
  btn: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: "center",
    marginTop: spacing.sm,
  },
  btnDisabled: { opacity: 0.6 },
  btnText: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: 16,
  },
  hint: {
    marginTop: spacing.xxl,
    padding: spacing.md,
    backgroundColor: colors.secondary,
    borderRadius: radius.md,
    alignItems: "flex-end",
    gap: 4,
  },
  hintTitle: {
    color: colors.mutedForeground,
    fontFamily: fonts.bold,
    fontSize: 12,
    marginBottom: 4,
  },
  hintRow: {
    color: colors.mutedForeground,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: "right",
  },
});
