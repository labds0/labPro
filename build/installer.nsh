; QLS installer: default install folder is D:\Quality Laboratory System when D: is a fixed disk.
; With no D: partition (or D: is a CD/USB/network drive) nothing is changed and the normal default is used.
; A folder the user installed to before (registry InstallLocation) is never overridden.
!macro preInit
  Push $R8
  Push $R9
  SetRegView 64
  ReadRegStr $R8 HKCU "${INSTALL_REGISTRY_KEY}" InstallLocation
  SetRegView 32
  ${If} $R8 == ""
    ReadRegStr $R8 HKCU "${INSTALL_REGISTRY_KEY}" InstallLocation
  ${EndIf}
  ${If} $R8 == ""
    System::Call 'kernel32::GetDriveTypeW(w "D:\") i .r9'
    ${If} $R9 == 3
      SetRegView 64
      WriteRegExpandStr HKCU "${INSTALL_REGISTRY_KEY}" InstallLocation "D:\Quality Laboratory System"
      SetRegView 32
      WriteRegExpandStr HKCU "${INSTALL_REGISTRY_KEY}" InstallLocation "D:\Quality Laboratory System"
    ${EndIf}
  ${EndIf}
  Pop $R9
  Pop $R8
!macroend
