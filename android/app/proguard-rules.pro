# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here.

# React Native
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }
-keep class com.facebook.jni.** { *; }

# Native modules
-keep class com.markflowbare.** { *; }
-keep class com.reactnativecommunity.** { *; }
-keep class com.htmltopdf.** { *; }
-keep class com.th3rdwave.safeareacontext.** { *; }
-keep class com.swmansion.** { *; }
-keep class cl.json.** { *; }

-dontwarn com.facebook.react.**
-dontwarn com.gemalto.jp2.**
-dontwarn com.tom_roush.pdfbox.**
