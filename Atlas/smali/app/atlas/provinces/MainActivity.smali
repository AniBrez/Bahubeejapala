.class public final Lapp/atlas/provinces/MainActivity;
.super Landroid/app/Activity;

.field private browser:Landroid/webkit/WebView;

.method public constructor <init>()V
    .locals 0
    invoke-direct {p0}, Landroid/app/Activity;-><init>()V
    return-void
.end method

.method protected onCreate(Landroid/os/Bundle;)V
    .locals 4
    invoke-super {p0,p1}, Landroid/app/Activity;->onCreate(Landroid/os/Bundle;)V
    new-instance v0, Landroid/webkit/WebView;
    invoke-direct {v0,p0}, Landroid/webkit/WebView;-><init>(Landroid/content/Context;)V
    iput-object v0,p0,Lapp/atlas/provinces/MainActivity;->browser:Landroid/webkit/WebView;
    const v1, 0xff10171b
    invoke-virtual {v0,v1}, Landroid/webkit/WebView;->setBackgroundColor(I)V
    invoke-virtual {v0}, Landroid/webkit/WebView;->getSettings()Landroid/webkit/WebSettings;
    move-result-object v1
    const/4 v2, 0x1
    invoke-virtual {v1,v2}, Landroid/webkit/WebSettings;->setJavaScriptEnabled(Z)V
    invoke-virtual {v1,v2}, Landroid/webkit/WebSettings;->setDomStorageEnabled(Z)V
    const/4 v2, 0x0
    invoke-virtual {v1,v2}, Landroid/webkit/WebSettings;->setBlockNetworkLoads(Z)V
    invoke-virtual {v1,v2}, Landroid/webkit/WebSettings;->setAllowFileAccess(Z)V
    invoke-virtual {v1,v2}, Landroid/webkit/WebSettings;->setAllowContentAccess(Z)V
    invoke-virtual {v1,v2}, Landroid/webkit/WebSettings;->setAllowUniversalAccessFromFileURLs(Z)V
    invoke-virtual {v1,v2}, Landroid/webkit/WebSettings;->setAllowFileAccessFromFileURLs(Z)V
    new-instance v1, Lapp/atlas/provinces/StreetClient;
    invoke-direct {v1,p0}, Lapp/atlas/provinces/StreetClient;-><init>(Landroid/content/Context;)V
    invoke-virtual {v0,v1}, Landroid/webkit/WebView;->setWebViewClient(Landroid/webkit/WebViewClient;)V
    const-string v2, "Street"
    invoke-virtual {v0,v1,v2}, Landroid/webkit/WebView;->addJavascriptInterface(Ljava/lang/Object;Ljava/lang/String;)V
    invoke-virtual {p0,v0}, Landroid/app/Activity;->setContentView(Landroid/view/View;)V
    const-string v1, "file:///android_asset/index.html"
    invoke-virtual {v0,v1}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V
    return-void
.end method

.method public onBackPressed()V
    .locals 3
    iget-object v0,p0,Lapp/atlas/provinces/MainActivity;->browser:Landroid/webkit/WebView;
    const-string v1, "window.goBack && window.goBack()"
    new-instance v2, Lapp/atlas/provinces/BackResult;
    invoke-direct {v2,p0}, Lapp/atlas/provinces/BackResult;-><init>(Landroid/app/Activity;)V
    invoke-virtual {v0,v1,v2}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    return-void
.end method
