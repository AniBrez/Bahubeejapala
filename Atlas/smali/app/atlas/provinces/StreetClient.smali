.class public final Lapp/atlas/provinces/StreetClient;
.super Landroid/webkit/WebViewClient;

# Only bundled pages have this bridge. There is deliberately no JS key getter.
.field private prefs:Landroid/content/SharedPreferences;
.field private volatile issue:I

.method public constructor <init>(Landroid/content/Context;)V
    .locals 2
    invoke-direct {p0}, Landroid/webkit/WebViewClient;-><init>()V
    const-string v0, "street"
    const/4 v1, 0x0
    invoke-virtual {p1,v0,v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;
    move-result-object v0
    iput-object v0,p0,Lapp/atlas/provinces/StreetClient;->prefs:Landroid/content/SharedPreferences;
    return-void
.end method

.method private secret()Ljava/security/Key;
    .locals 6
    const-string v0, "AndroidKeyStore"
    const-string v1, "maps.street.1"
    invoke-static {v0}, Ljava/security/KeyStore;->getInstance(Ljava/lang/String;)Ljava/security/KeyStore;
    move-result-object v2
    const/4 v3, 0x0
    invoke-virtual {v2,v3}, Ljava/security/KeyStore;->load(Ljava/security/KeyStore$LoadStoreParameter;)V
    invoke-virtual {v2,v1,v3}, Ljava/security/KeyStore;->getKey(Ljava/lang/String;[C)Ljava/security/Key;
    move-result-object v2
    if-eqz v2, :create
    return-object v2
    :create
    const-string v2, "AES"
    invoke-static {v2,v0}, Ljavax/crypto/KeyGenerator;->getInstance(Ljava/lang/String;Ljava/lang/String;)Ljavax/crypto/KeyGenerator;
    move-result-object v0
    new-instance v2, Landroid/security/keystore/KeyGenParameterSpec$Builder;
    const/4 v3, 0x3
    invoke-direct {v2,v1,v3}, Landroid/security/keystore/KeyGenParameterSpec$Builder;-><init>(Ljava/lang/String;I)V
    const-string v3, "GCM"
    filled-new-array {v3}, [Ljava/lang/String;
    move-result-object v4
    invoke-virtual {v2,v4}, Landroid/security/keystore/KeyGenParameterSpec$Builder;->setBlockModes([Ljava/lang/String;)Landroid/security/keystore/KeyGenParameterSpec$Builder;
    const-string v3, "NoPadding"
    filled-new-array {v3}, [Ljava/lang/String;
    move-result-object v4
    invoke-virtual {v2,v4}, Landroid/security/keystore/KeyGenParameterSpec$Builder;->setEncryptionPaddings([Ljava/lang/String;)Landroid/security/keystore/KeyGenParameterSpec$Builder;
    invoke-virtual {v2}, Landroid/security/keystore/KeyGenParameterSpec$Builder;->build()Landroid/security/keystore/KeyGenParameterSpec;
    move-result-object v1
    invoke-virtual {v0,v1}, Ljavax/crypto/KeyGenerator;->init(Ljava/security/spec/AlgorithmParameterSpec;)V
    invoke-virtual {v0}, Ljavax/crypto/KeyGenerator;->generateKey()Ljavax/crypto/SecretKey;
    move-result-object v1
    return-object v1
.end method

.method public storeKey(Ljava/lang/String;)Z
    .locals 8
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    :try_start
    iget-object v0,p0,Lapp/atlas/provinces/StreetClient;->prefs:Landroid/content/SharedPreferences;
    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;
    move-result-object v0
    const-string v1, "iv"
    const-string v2, "data"
    invoke-virtual {p1}, Ljava/lang/String;->isEmpty()Z
    move-result v3
    if-eqz v3, :write
    invoke-interface {v0,v1}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;
    invoke-interface {v0,v2}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;
    goto :save
    :write
    const-string v3, "[a-zA-Z0-9_-]{25,128}"
    invoke-virtual {p1,v3}, Ljava/lang/String;->matches(Ljava/lang/String;)Z
    move-result v3
    if-eqz v3, :bad
    const-string v3, "AES/GCM/NoPadding"
    invoke-static {v3}, Ljavax/crypto/Cipher;->getInstance(Ljava/lang/String;)Ljavax/crypto/Cipher;
    move-result-object v3
    invoke-direct {p0}, Lapp/atlas/provinces/StreetClient;->secret()Ljava/security/Key;
    move-result-object v4
    const/4 v5, 0x1
    invoke-virtual {v3,v5,v4}, Ljavax/crypto/Cipher;->init(ILjava/security/Key;)V
    invoke-virtual {p1}, Ljava/lang/String;->getBytes()[B
    move-result-object v4
    invoke-virtual {v3,v4}, Ljavax/crypto/Cipher;->doFinal([B)[B
    move-result-object v4
    invoke-virtual {v3}, Ljavax/crypto/Cipher;->getIV()[B
    move-result-object v3
    const/4 v5, 0x2
    invoke-static {v3,v5}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;
    move-result-object v3
    invoke-static {v4,v5}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;
    move-result-object v4
    invoke-interface {v0,v1,v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;
    invoke-interface {v0,v2,v4}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;
    :save
    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->commit()Z
    move-result v0
    return v0
    :try_end
    .catch Ljava/lang/Exception; {:try_start .. :try_end} :bad
    :bad
    const/4 v0, 0x0
    return v0
.end method

.method public ready()Z
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    iget-object v0,p0,Lapp/atlas/provinces/StreetClient;->prefs:Landroid/content/SharedPreferences;
    const-string v1, "data"
    invoke-interface {v0,v1}, Landroid/content/SharedPreferences;->contains(Ljava/lang/String;)Z
    move-result v0
    return v0
.end method

.method public status()I
    .locals 1
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    iget v0,p0,Lapp/atlas/provinces/StreetClient;->issue:I
    return v0
.end method

.method private credential()Ljava/lang/String;
    .locals 7
    iget-object v0,p0,Lapp/atlas/provinces/StreetClient;->prefs:Landroid/content/SharedPreferences;
    const-string v1, "iv"
    const-string v2, "data"
    const-string v3, ""
    invoke-interface {v0,v1,v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v1
    invoke-interface {v0,v2,v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v2
    const/4 v3, 0x2
    invoke-static {v1,v3}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B
    move-result-object v1
    invoke-static {v2,v3}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B
    move-result-object v2
    new-instance v4, Ljavax/crypto/spec/GCMParameterSpec;
    const/16 v5, 0x80
    invoke-direct {v4,v5,v1}, Ljavax/crypto/spec/GCMParameterSpec;-><init>(I[B)V
    const-string v1, "AES/GCM/NoPadding"
    invoke-static {v1}, Ljavax/crypto/Cipher;->getInstance(Ljava/lang/String;)Ljavax/crypto/Cipher;
    move-result-object v1
    invoke-direct {p0}, Lapp/atlas/provinces/StreetClient;->secret()Ljava/security/Key;
    move-result-object v5
    invoke-virtual {v1,v3,v5,v4}, Ljavax/crypto/Cipher;->init(ILjava/security/Key;Ljava/security/spec/AlgorithmParameterSpec;)V
    invoke-virtual {v1,v2}, Ljavax/crypto/Cipher;->doFinal([B)[B
    move-result-object v2
    new-instance v0, Ljava/lang/String;
    invoke-direct {v0,v2}, Ljava/lang/String;-><init>([B)V
    return-object v0
.end method

# Keep the bundled UI isolated. Open genuine external links in a separate app.
.method public shouldOverrideUrlLoading(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Z
    .locals 4
    :start
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->isForMainFrame()Z
    move-result v0
    if-eqz v0, :stop
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;
    move-result-object v0
    invoke-virtual {v0}, Landroid/net/Uri;->getScheme()Ljava/lang/String;
    move-result-object v1
    const-string v2, "https"
    invoke-virtual {v2,v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v1
    if-eqz v1, :stop
    new-instance v1, Landroid/content/Intent;
    const-string v2, "android.intent.action.VIEW"
    invoke-direct {v1,v2,v0}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V
    invoke-virtual {p1}, Landroid/webkit/WebView;->getContext()Landroid/content/Context;
    move-result-object v2
    invoke-virtual {v2,v1}, Landroid/content/Context;->startActivity(Landroid/content/Intent;)V
    :end
    .catch Ljava/lang/Exception; {:start .. :end} :stop
    :stop
    const/4 v0, 0x1
    return v0
.end method

# WebView runs interception on a worker thread. Never supply credentials to a caller-selected URL.
.method public shouldInterceptRequest(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Landroid/webkit/WebResourceResponse;
    .locals 11
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;
    move-result-object v0
    invoke-virtual {v0}, Landroid/net/Uri;->toString()Ljava/lang/String;
    move-result-object v1
    const-string v2, "https://poles.invalid/"
    invoke-virtual {v1,v2}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z
    move-result v2
    if-nez v2, :picture
    const/4 v0, 0x0
    return-object v0
    :picture
    const/4 v1, 0x0
    iput v1,p0,Lapp/atlas/provinces/StreetClient;->issue:I
    :start
    invoke-virtual {v0}, Landroid/net/Uri;->getEncodedQuery()Ljava/lang/String;
    move-result-object v0
    const-string v1, "(?:pano=[A-Za-z0-9_-]{20,120}|location=-?[0-9.]{1,10},-?[0-9.]{1,10}&radius=3000&source=outdoor)&heading=[0-9.]{1,7}&pitch=-?[0-9.]{1,6}&fov=[0-9]{1,3}"
    invoke-virtual {v0,v1}, Ljava/lang/String;->matches(Ljava/lang/String;)Z
    move-result v1
    if-eqz v1, :failure
    new-instance v1, Ljava/lang/StringBuilder;
    const-string v2, "https://maps.googleapis.com/maps/api/streetview?size=640x480&return_error_code=true&"
    invoke-direct {v1,v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V
    invoke-virtual {v1,v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    const-string v2, "&key="
    invoke-virtual {v1,v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-direct {p0}, Lapp/atlas/provinces/StreetClient;->credential()Ljava/lang/String;
    move-result-object v2
    invoke-virtual {v1,v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;
    move-result-object v1
    new-instance v2, Ljava/net/URL;
    invoke-direct {v2,v1}, Ljava/net/URL;-><init>(Ljava/lang/String;)V
    invoke-virtual {v2}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;
    move-result-object v2
    check-cast v2, Ljavax/net/ssl/HttpsURLConnection;
    const/4 v1, 0x0
    invoke-virtual {v2,v1}, Ljava/net/HttpURLConnection;->setInstanceFollowRedirects(Z)V
    invoke-virtual {v2,v1}, Ljava/net/URLConnection;->setUseCaches(Z)V
    const/16 v1, 0x2ee0
    invoke-virtual {v2,v1}, Ljava/net/URLConnection;->setConnectTimeout(I)V
    invoke-virtual {v2,v1}, Ljava/net/URLConnection;->setReadTimeout(I)V
    const-string v0, "X-Android-Package"
    const-string v1, "app.atlas.provinces"
    invoke-virtual {v2,v0,v1}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V
    const-string v0, "X-Android-Cert"
    const-string v1, "293087354B28C19AC44D5BA4326FBF3B3A4F3E93"
    invoke-virtual {v2,v0,v1}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V
    invoke-virtual {v2}, Ljava/net/HttpURLConnection;->getResponseCode()I
    move-result v3
    const/16 v4, 0xc8
    if-ne v3,v4,:denied
    invoke-virtual {v2}, Ljava/net/URLConnection;->getContentType()Ljava/lang/String;
    move-result-object v5
    const-string v6, "image/"
    invoke-virtual {v5,v6}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z
    move-result v6
    if-eqz v6,:denied
    invoke-virtual {v2}, Ljava/net/URLConnection;->getInputStream()Ljava/io/InputStream;
    move-result-object v3
    new-instance v4, Landroid/webkit/WebResourceResponse;
    const/4 v6, 0x0
    invoke-direct {v4,v5,v6,v3}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/io/InputStream;)V
    const-string v5, "Cache-Control"
    const-string v6, "no-store, private"
    invoke-static {v5,v6}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;
    move-result-object v5
    invoke-virtual {v4,v5}, Landroid/webkit/WebResourceResponse;->setResponseHeaders(Ljava/util/Map;)V
    return-object v4
    :denied
    iput v3,p0,Lapp/atlas/provinces/StreetClient;->issue:I
    invoke-virtual {v2}, Ljava/net/HttpURLConnection;->disconnect()V
    :end
    .catch Ljava/lang/Exception; {:start .. :end} :failure
    :failure
    new-instance v0, Landroid/webkit/WebResourceResponse;
    const-string v1, "text/plain"
    const/4 v2, 0x0
    invoke-direct {v0,v1,v2,v2}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/io/InputStream;)V
    return-object v0
.end method
