import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, IdCard, UserPlus, LogIn, ArrowLeft, Check, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthMode, LoginData, RegisterData, UserType } from '../../types/auth';
import { formatCPF, isValidCPF, validateEmail, validatePassword } from '../../utils/cpf-validation';
// import Logo from '../Layout/Logo';

interface AuthPageProps {
  onLoginSuccess: (userData: any) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [fullScreenLoading, setFullScreenLoading] = useState(false);
  
  // Estados dos formulários
  const [loginData, setLoginData] = useState<LoginData>({
    email: '',
    password: '',
    userType: 'cliente'
  });
  const [registerData, setRegisterData] = useState<RegisterData>({
    email: '',
    password: '',
    confirmPassword: '',
    cpf: '',
    firstName: '',
    lastName: '',
    userType: 'cliente'
  });
  const [recoverEmail, setRecoverEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  
  // Estados de visibilidade das senhas
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Estados de mensagens
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Funções de navegação entre modos
  const switchMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    clearMessages();
  };

  const goToRecover = () => {
    setMode('recover');
    clearMessages();
  };

  const goToVerification = () => {
    setMode('verification');
    clearMessages();
  };

  const backToLogin = () => {
    setMode('login');
    clearMessages();
  };

  const clearMessages = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  // Handlers dos formulários
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!loginData.email || !loginData.password) {
      setErrorMessage('Por favor, preencha todos os campos');
      return;
    }

    if (!validateEmail(loginData.email)) {
      setErrorMessage('Por favor, insira um email válido');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      // Simular chamada da API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setFullScreenLoading(true);
      
      // Simular dados do usuário logado
      const userData = {
        id: '1',
        firstName: loginData.email.split('@')[0],
        lastName: 'Usuario',
        email: loginData.email,
        cpf: '123.456.789-00',
        userType: loginData.userType,
        isProfileComplete: true
      };
      
      // Chamar callback de sucesso após delay de loading
      setTimeout(() => {
        setFullScreenLoading(false);
        onLoginSuccess(userData);
      }, 1000);
      
    } catch (error) {
      setErrorMessage('Credenciais inválidas. Por favor, tente novamente.');
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const { email, password, confirmPassword, cpf, firstName, lastName } = registerData;
    
    if (!email || !password || !confirmPassword || !cpf || !firstName) {
      setErrorMessage('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    if (!validateEmail(email)) {
      setErrorMessage('Por favor, insira um email válido');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('As senhas não coincidem');
      return;
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      setErrorMessage(passwordValidation.message || 'Senha inválida');
      return;
    }

    if (!isValidCPF(cpf)) {
      setErrorMessage('CPF inválido! Verifique os dados informados.');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      // Simular chamada da API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSuccessMessage('Cadastro realizado com sucesso!');
      
      // Simular dados do usuário após cadastro
      const userData = {
        id: '2',
        firstName: firstName,
        lastName: lastName || 'Usuario',
        email: email,
        cpf: cpf,
        userType: registerData.userType,
        isProfileComplete: true
      };
      
      // Redirecionar para verificação após 2 segundos
      setTimeout(() => {
        goToVerification();
        // Após a verificação, automaticamente fazer login
        setTimeout(() => {
          onLoginSuccess(userData);
        }, 3000);
      }, 2000);
      
    } catch (error) {
      setErrorMessage('Erro ao realizar cadastro. Tente novamente mais tarde.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRecover = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!recoverEmail) {
      setErrorMessage('Por favor, preencha o e-mail para recuperação');
      return;
    }

    if (!validateEmail(recoverEmail)) {
      setErrorMessage('Por favor, insira um e-mail válido');
      return;
    }

    try {
      // Simular chamada da API
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccessMessage('Link de recuperação enviado! Verifique seu e-mail.');
      setTimeout(() => {
        backToLogin();
      }, 3000);
    } catch (error) {
      setErrorMessage('Erro ao enviar link de recuperação');
    }
  };

  const handleVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!verificationCode) {
      setErrorMessage('Por favor, insira o código de verificação');
      return;
    }

    setIsLoading(true);

    try {
      // Simular verificação
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simular código correto (1234)
      if (verificationCode === '1234') {
        setSuccessMessage('Conta verificada com sucesso!');
        
        // Simular login automático após verificação
        setTimeout(() => {
          const userData = {
            id: '3',
            firstName: 'Usuario',
            lastName: 'Verificado',
            email: registerData.email || 'usuario@exemplo.com'
          };
          onLoginSuccess(userData);
        }, 2000);
      } else {
        setVerificationCode('');
        setErrorMessage('Código de verificação incorreto. Tente novamente.');
      }
    } catch (error) {
      setErrorMessage('Erro na verificação');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    setRegisterData(prev => ({ ...prev, cpf: formatted }));
  };

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center relative overflow-hidden">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      {/* Loading de tela cheia */}
      <AnimatePresence>
        {fullScreenLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gradient-dark flex items-center justify-center z-50"
          >
            <div className="text-center">
              <div className="loading-logo mb-8 animate-float flex justify-center">
                <div className="w-24 h-24 bg-gradient-to-r from-orange-600 to-blue-900 rounded-2xl flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
                  CD
                </div>
              </div>
              <div className="w-16 h-16 border-4 border-white/20 border-t-secondary-400 rounded-full animate-spin mx-auto mb-6"></div>
              <h2 className="text-white text-2xl font-bold mb-4">Carregando...</h2>
              <p className="text-white/80 text-lg">Preparando sua experiência de compras</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Container principal */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`flex w-[90%] max-w-6xl min-h-[650px] bg-white rounded-3xl shadow-card overflow-hidden relative z-10 transition-all duration-700 ${
          mode === 'register' || mode === 'verification' || mode === 'recover' ? 'flex-row-reverse' : ''
        }`}
      >
        {/* Lado das informações */}
        <div className={`flex-1 ${mode === 'register' || mode === 'verification' || mode === 'recover' ? 'bg-gradient-dark' : 'bg-gradient-light'} flex items-center justify-center relative transition-all duration-700`}>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary-500/20 rounded-full blur-2xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-secondary-400/20 rounded-full blur-2xl"></div>
          </div>
          
          <div className="text-center p-12 relative z-10">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Logo */}
              <div className="mb-8 flex justify-center">
                <div className="w-24 h-24 bg-gradient-to-r from-orange-600 to-blue-900 rounded-2xl flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                  CD
                </div>
              </div>

              {/* Conteúdo baseado no modo */}
              {mode === 'login' && (
                <>
                  <h2 className="text-4xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
                    Bem-vindo ao CEASA Digital!
                  </h2>
                  <p className="text-xl text-gray-600 mb-8">
                    Acesse sua conta e descubra os melhores produtos alimentícios locais
                  </p>
                  <button
                    onClick={switchMode}
                    className="btn-primary flex items-center gap-2 mx-auto"
                  >
                    <UserPlus size={20} />
                    Cadastre-se
                  </button>
                </>
              )}

              {mode === 'register' && (
                <>
                  <h2 className="text-4xl font-bold mb-6 text-white">
                    Já tem uma conta?
                  </h2>
                  <p className="text-xl text-white/80 mb-8">
                    Faça login e acesse todos os nossos produtos frescos e locais
                  </p>
                  <button
                    onClick={switchMode}
                    className="bg-white text-primary-500 font-bold py-3 px-6 rounded-full transition-all duration-300 hover:shadow-glow hover:-translate-y-1 flex items-center gap-2 mx-auto"
                  >
                    <LogIn size={20} />
                    Fazer Login
                  </button>
                </>
              )}

              {(mode === 'recover' || mode === 'verification') && (
                <>
                  <h2 className="text-4xl font-bold mb-6 text-white">
                    {mode === 'recover' ? 'Esqueceu a sua senha?' : 'Quase lá!'}
                  </h2>
                  <p className="text-xl text-white/80 mb-8">
                    {mode === 'recover' 
                      ? 'Digite o e-mail cadastrado e enviaremos as instruções para recuperação'
                      : 'Enviamos um código para o seu e-mail. Insira-o ao lado para verificar sua conta'
                    }
                  </p>
                  <button
                    onClick={backToLogin}
                    className="bg-white text-primary-500 font-bold py-3 px-6 rounded-full transition-all duration-300 hover:shadow-glow hover:-translate-y-1 flex items-center gap-2 mx-auto"
                  >
                    <ArrowLeft size={20} />
                    Voltar para o Login
                  </button>
                </>
              )}
            </motion.div>
          </div>
        </div>

        {/* Lado dos formulários */}
        <div className="flex-1 bg-gradient-dark flex items-center justify-center relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-primary-500/30 rounded-full blur-2xl"></div>
            <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-secondary-400/30 rounded-full blur-2xl"></div>
          </div>

          <div className="w-full max-w-md p-12 relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Formulário de Login */}
                {mode === 'login' && (
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-8 text-center">
                      Login
                      <div className="w-16 h-1 bg-gradient-to-r from-secondary-400 to-primary-500 mx-auto mt-2 rounded-full"></div>
                    </h2>

                    <form onSubmit={handleLogin} className="space-y-6">
                      {/* Seleção de tipo de usuário */}
                      <div className="space-y-3">
                        <label className="text-white/80 text-sm font-medium">Tipo de usuário:</label>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { value: 'cliente' as UserType, label: 'Cliente' },
                            { value: 'produtor' as UserType, label: 'Produtor' },
                            { value: 'entregador' as UserType, label: 'Entregador' },
                            { value: 'admin' as UserType, label: 'Admin' }
                          ].map((option) => (
                            <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                              <input
                                type="radio"
                                name="userType"
                                value={option.value}
                                checked={loginData.userType === option.value}
                                onChange={(e) => setLoginData(prev => ({ ...prev, userType: e.target.value as UserType }))}
                                className="w-4 h-4 text-secondary-400 bg-white/10 border-white/30 focus:ring-secondary-400 focus:ring-2"
                              />
                              <span className="text-white/80 text-sm">{option.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="relative">
                        <input
                          type="email"
                          placeholder="Email"
                          value={loginData.email}
                          onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                          required
                        />
                        <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                      </div>

                      <div className="relative">
                        <input
                          type={showLoginPassword ? 'text' : 'password'}
                          placeholder="Senha"
                          value={loginData.password}
                          onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                          className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPassword(!showLoginPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-secondary-400 transition-colors"
                        >
                          {showLoginPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={goToRecover}
                        className="text-white/80 hover:text-secondary-400 transition-colors text-sm"
                      >
                        Esqueci minha senha
                      </button>

                      {/* Mensagens de erro */}
                      {errorMessage && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-full text-center flex items-center justify-center gap-2"
                        >
                          <AlertTriangle size={16} />
                          {errorMessage}
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-secondary-400 to-primary-500 text-dark-900 font-bold py-4 rounded-full transition-all duration-300 hover:shadow-glow-yellow hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isLoading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin"></div>
                            Entrando...
                          </>
                        ) : (
                          <>
                            <LogIn size={20} />
                            Entrar
                          </>
                        )}
                      </button>

                      <div className="text-center">
                        <p className="text-white/40 text-sm">
                          Todos os direitos reservados ao CEASA Digital
                        </p>
                      </div>
                    </form>
                  </div>
                )}

                {/* Formulário de Cadastro */}
                {mode === 'register' && (
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-8 text-center">
                      Cadastro
                      <div className="w-16 h-1 bg-gradient-to-r from-secondary-400 to-primary-500 mx-auto mt-2 rounded-full"></div>
                    </h2>

                    <form onSubmit={handleRegister} className="space-y-4">
                      {/* Seleção de tipo de usuário */}
                      <div className="space-y-3">
                        <label className="text-white/80 text-sm font-medium">Tipo de usuário:</label>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { value: 'cliente' as UserType, label: 'Cliente' },
                            { value: 'produtor' as UserType, label: 'Produtor' },
                            { value: 'entregador' as UserType, label: 'Entregador' }
                          ].map((option) => (
                            <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                              <input
                                type="radio"
                                name="userType"
                                value={option.value}
                                checked={registerData.userType === option.value}
                                onChange={(e) => setRegisterData(prev => ({ ...prev, userType: e.target.value as UserType }))}
                                className="w-4 h-4 text-secondary-400 bg-white/10 border-white/30 focus:ring-secondary-400 focus:ring-2"
                              />
                              <span className="text-white/80 text-sm">{option.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="relative flex-1">
                          <input
                            type="text"
                            placeholder="Nome"
                            value={registerData.firstName}
                            onChange={(e) => setRegisterData(prev => ({ ...prev, firstName: e.target.value }))}
                            className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                            required
                          />
                          <User className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                        </div>

                        <div className="relative flex-1">
                          <input
                            type="text"
                            placeholder="Sobrenome"
                            value={registerData.lastName}
                            onChange={(e) => setRegisterData(prev => ({ ...prev, lastName: e.target.value }))}
                            className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                          />
                          <User className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                        </div>
                      </div>

                      <div className="relative">
                        <input
                          type="email"
                          placeholder="Email"
                          value={registerData.email}
                          onChange={(e) => setRegisterData(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                          required
                        />
                        <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                      </div>

                      <div className="relative">
                        <input
                          type="text"
                          placeholder="CPF (000.000.000-00)"
                          value={registerData.cpf}
                          onChange={handleCPFChange}
                          maxLength={14}
                          className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                          required
                        />
                        <IdCard className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                      </div>

                      <div className="relative">
                        <input
                          type={showRegisterPassword ? 'text' : 'password'}
                          placeholder="Senha"
                          value={registerData.password}
                          onChange={(e) => setRegisterData(prev => ({ ...prev, password: e.target.value }))}
                          className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-secondary-400 transition-colors"
                        >
                          {showRegisterPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>

                      <div className="relative">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirmar Senha"
                          value={registerData.confirmPassword}
                          onChange={(e) => setRegisterData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                          className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-secondary-400 transition-colors"
                        >
                          {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>

                      {/* Campos específicos por tipo de usuário */}
                      {registerData.userType === 'entregador' && (
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="CNH (obrigatório)"
                            value={registerData.cnh || ''}
                            onChange={(e) => setRegisterData(prev => ({ ...prev, cnh: e.target.value }))}
                            className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                            required
                          />
                          <IdCard className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                        </div>
                      )}

                      {registerData.userType === 'produtor' && (
                        <>
                          <div className="relative">
                            <input
                              type="text"
                              placeholder="Nome da Empresa/Fazenda"
                              value={registerData.companyName || ''}
                              onChange={(e) => setRegisterData(prev => ({ ...prev, companyName: e.target.value }))}
                              className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                              required
                            />
                            <User className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                          </div>
                          <div className="relative">
                            <input
                              type="text"
                              placeholder="Localização da Fazenda"
                              value={registerData.farmLocation || ''}
                              onChange={(e) => setRegisterData(prev => ({ ...prev, farmLocation: e.target.value }))}
                              className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                              required
                            />
                            <User className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                          </div>
                        </>
                      )}

                      {/* Mensagens */}
                      {errorMessage && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-full text-center flex items-center justify-center gap-2"
                        >
                          <AlertTriangle size={16} />
                          {errorMessage}
                        </motion.div>
                      )}

                      {successMessage && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-full text-center flex items-center justify-center gap-2"
                        >
                          <Check size={16} />
                          {successMessage}
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-secondary-400 to-primary-500 text-dark-900 font-bold py-4 rounded-full transition-all duration-300 hover:shadow-glow-yellow hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isLoading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin"></div>
                            Cadastrando...
                          </>
                        ) : (
                          <>
                            <UserPlus size={20} />
                            {registerData.userType === 'cliente' ? 'Cadastrar' : 'Solicitar Cadastro'}
                          </>
                        )}
                      </button>

                      <div className="text-center">
                        <p className="text-white/40 text-sm">
                          Todos os direitos reservados ao CEASA Digital
                        </p>
                      </div>
                    </form>
                  </div>
                )}

                {/* Formulário de Recuperação */}
                {mode === 'recover' && (
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-8 text-center">
                      Esqueci a minha senha
                      <div className="w-16 h-1 bg-gradient-to-r from-secondary-400 to-primary-500 mx-auto mt-2 rounded-full"></div>
                    </h2>

                    <form onSubmit={handleRecover} className="space-y-6">
                      <div className="relative">
                        <input
                          type="email"
                          placeholder="Email cadastrado"
                          value={recoverEmail}
                          onChange={(e) => setRecoverEmail(e.target.value)}
                          className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm"
                          required
                        />
                        <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                      </div>

                      {/* Mensagens */}
                      {errorMessage && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-full text-center flex items-center justify-center gap-2"
                        >
                          <AlertTriangle size={16} />
                          {errorMessage}
                        </motion.div>
                      )}

                      {successMessage && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-full text-center flex items-center justify-center gap-2"
                        >
                          <Check size={16} />
                          {successMessage}
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-secondary-400 to-primary-500 text-dark-900 font-bold py-4 rounded-full transition-all duration-300 hover:shadow-glow-yellow hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
                      >
                        <Mail size={20} />
                        Enviar Link
                      </button>
                    </form>
                  </div>
                )}

                {/* Formulário de Verificação */}
                {mode === 'verification' && (
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-8 text-center">
                      Verificar Conta
                      <div className="w-16 h-1 bg-gradient-to-r from-secondary-400 to-primary-500 mx-auto mt-2 rounded-full"></div>
                    </h2>

                    <p className="text-white/80 text-center mb-6">
                      Insira o código enviado para o seu e-mail.
                    </p>

                    <form onSubmit={handleVerification} className="space-y-6">
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Código de Verificação"
                          value={verificationCode}
                          onChange={(e) => setVerificationCode(e.target.value)}
                          className="w-full px-6 py-4 pr-12 bg-white/10 border-2 border-white/20 rounded-full text-white placeholder-white/60 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400/30 transition-all duration-300 backdrop-blur-sm text-center text-lg tracking-widest"
                          required
                        />
                        <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                      </div>

                      {/* Mensagens */}
                      {errorMessage && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-full text-center flex items-center justify-center gap-2"
                        >
                          <AlertTriangle size={16} />
                          {errorMessage}
                        </motion.div>
                      )}

                      {successMessage && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-full text-center flex items-center justify-center gap-2"
                        >
                          <Check size={16} />
                          {successMessage}
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-secondary-400 to-primary-500 text-dark-900 font-bold py-4 rounded-full transition-all duration-300 hover:shadow-glow-yellow hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isLoading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin"></div>
                            Verificando...
                          </>
                        ) : (
                          <>
                            <Check size={20} />
                            Verificar
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        className="w-full text-white/70 hover:text-secondary-400 transition-colors text-sm"
                      >
                        Não recebeu? Reenviar código
                      </button>
                    </form>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
