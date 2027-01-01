.class public final Lapp/atlas/provinces/BackResult;
.super Ljava/lang/Object;
.implements Landroid/webkit/ValueCallback;
.field private activity:Landroid/app/Activity;

.method public constructor <init>(Landroid/app/Activity;)V
    .locals 0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1,p0,Lapp/atlas/provinces/BackResult;->activity:Landroid/app/Activity;
    return-void
.end method

.method public onReceiveValue(Ljava/lang/Object;)V
    .locals 2
    const-string v0, "true"
    invoke-virtual {v0,p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v0
    if-eqz v0, :done
    iget-object v0,p0,Lapp/atlas/provinces/BackResult;->activity:Landroid/app/Activity;
    const/4 v1, 0x1
    invoke-virtual {v0,v1}, Landroid/app/Activity;->moveTaskToBack(Z)Z
    :done
    return-void
.end method
